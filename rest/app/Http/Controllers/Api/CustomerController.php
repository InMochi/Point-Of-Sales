<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Customers;
use App\Models\Employee;

class CustomerController extends Controller
{
    public function all() {
        return Customers::get();
    }
    
    public function index(Request $request)
    {
        $search = $request->query('search');

        $query = Customers::query();

        if ($search) {
            $query
                ->where('customerName', 'like', "%{$search}%")
                ->orWhere('contactLastName', 'like', "%{$search}%")
                ->orWhere('contactFirstName', 'like', "%{$search}%");
        }

        $customer = $query->paginate(20);

        return response()->json($customer);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
        'customerName' => 'required|string',
        'contactLastName' => 'required|string', 
        'contactFirstName' => 'required|string', 
        'phone' => 'required|regex:/^\+\d+$/',
        'addressLine1' => 'nullable|string', 
        'addressLine2' => 'nullable|string', 
        'city' => 'required|string', 
        'state' => 'required|string', 
        'postalCode' => 'required|string', 
        'country' => 'required|string', 
        'salesRepEmployeeNumber' => 'nullable|exists:employees,employeeNumber', 
        'creditLimit' => 'required|numeric',
        ]);

        $currentCount = Customers::count();

        $generateCustomerNumber = 'CM-' . str_pad($currentCount + 1, 4, '0' , STR_PAD_LEFT);

        $validated['customerNumber'] = $generateCustomerNumber;

        $customer = Customers::create($validated);

        return response()->json(
            [
                'message' => 'customer is created',
                'CM' => [
                    'customerNumber' => $customer->customerNumber,
                ],
                'data' => $customer
            ],
            201,
        );
    }

    public function show(Request $request,$customerNumber)
    {
        $include = $request->query('include');
        $query = Customers::query();


        $customer = $query->find($customerNumber);
         
        if(!$customer){
            return response()->json([
                'message' => 'records not found'
            ],404);
        }

        return response()->json([
            'message' => 'records found',
            'data' => $customer
        ],200);
    }


    public function update(Request $request, $customerNumber)
    {
        $customer = Customers::find($customerNumber);

        if (!$customer){
            return response()->json([
                'message' => 'customer not found'
            ],404);
        }

        $validated = $request->validate([
            'customerName' => 'required|string',
            'contactLastName' => 'required|string', 
            'contactFirstName' => 'required|string', 
            'phone' => 'required|regex:/^\+\d+$/',
            'addressLine1' => 'nullable|string', 
            'addressLine2' => 'nullable|string', 
            'city' => 'required|string', 
            'state' => 'required|string', 
            'postalCode' => 'required|string', 
            'country' => 'required|string', 
            'salesRepEmployeeNumber' => 'nullable|exists:employees,employeeNumber', 
            'creditLimit' => 'required|numeric',
        ]);

        $customer->update($validated);

        return response()->json([
            'massage' =>'data updated',
            'data' => $customer
        ],200);
    }


    public function destroy($customerNumber)
    {
        
        $customer = Customers::find($customerNumber);

        if (!$customer) {
            return response()->json(
                [
                    'massage' => 'customer not found',
                ],
                404,
            );
        }

        if ($customer->salesRepEmployeeNumber !== null) {
            return response()->json([
                'message' => 'cannot delete customer because it still has a salesRepEmployeeNumber'
            ], 400);
        }

        $customer->delete();

        return response()->json([
            'message' => 'deleted'
        ],200);
    }
}
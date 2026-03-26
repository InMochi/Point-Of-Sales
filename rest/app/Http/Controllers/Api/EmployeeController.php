<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Employee;
use App\Models\Office;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use function Laravel\Prompts\search;

class EmployeeController extends Controller
{
    public function all()
    {
        return Employee::select('employeeNumber', 'firstName', 'lastName')->get();
    }

    public function index(Request $request)
    {
        $search = $request->query('search');
        $officeCode = $request->query('officeCode');

        $query = Employee::query();

        if ($search) {
            $query
                ->where('firstName', 'like', "%{$search}%")
                ->orWhere('officeCode', 'like', "%{$search}%")
                ->orWhere('jobTitle', 'like', "%{$search}%");
        }

        //Category filter by officeCode

        if ($officeCode) {
            $query->where('officeCode', $officeCode);
        }

        //Pagination 20 data perPage

        $employee = $query->paginate(20);

        return response()->json($employee);
    }

    public function destroy($employeeNumber)
    {
        // find employee
        $employee = Employee::find($employeeNumber);

        if (!$employee) {
            return response()->json(
                [
                    'massage' => 'employee not found',
                ],
                404,
            );
        }

        // check employee relation
        $hasSubordinates = Employee::where('reportsTo', $employeeNumber)->exists();

        if ($hasSubordinates) {
            return response()->json(
                [
                    'massage' => 'cannot delete employe because it stil has subordinates',
                ],
                400,
            );
        }

        // if there is no relation than delete employee
        $employee->delete();

        return response()->json(
            [
                'message' => 'employee is deleted',
            ],
            200,
        );
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'lastName' => 'required|string',
            'firstName' => 'nullable|string',
            'extension' => 'required|string',
            'email' => 'required|email',
            'officeCode' => 'required|string|exists:offices,officeCode',
            'reportsTo' => 'nullable|string|exists:employees,employeeNumber',
            'jobTitle' => 'required|string',
        ]);

        $currentCount = Employee::count();

        $generateEmployeeNumber = 'EMP-' . str_pad($currentCount + 1, 6, '0' , STR_PAD_LEFT);

        $validated['employeeNumber'] = $generateEmployeeNumber;

        $employee = Employee::create($validated);

        return response()->json(
            [
                'message' => 'Employee is created',
                'data' => [
                    'employeeNumber' => $employee->employeeNumber,
                    'lastName' => $employee->lastName,
                    'firstName' => $employee->firstName,
                    'extension' => $employee->extension,
                    'email' => $employee->email,
                    'officeCode' => $employee->officeCode,
                    'reportsTo' => $employee->reportsTo,
                    'jobTitle' => $employee->jobTitle,
                ],
            ],
            201,
        );
    }

    public function show(Request $request,$employeeNumber)
    {
        $include = $request->query('include');
        $query = Employee::query();

        if ($include == 'office'){
            $query->with('office');
        } elseif ($include == 'all'){
            $query->with(['office', 'leader']);
        }

        $employee = $query->find($employeeNumber);
         
        if(!$employee){
            return response()->json([
                'message' => 'records not found'
            ],404);
        }

        return response()->json([
            'message' => 'records found',
            'data' => $employee
        ],200);
    }

    public function update(Request $request, $employeeNumber)
    {
        $employee = Employee::find($employeeNumber);

        if (!$employee){
            return response()->json([
                'message' => 'employee not found'
            ],404);
        }

        $validated = $request->validate([
            'lastName' => 'required|string',
            'firstName' => 'nullable|string',
            'extension' => 'required|string',
            'email' => 'required|email',
            'officeCode' => 'required|string|exists:offices,officeCode',
            'reportsTo' => 'nullable|string|exists:employees,employeeNumber',
            'jobTitle' => 'required|string',
        ]);

        $employee->update($validated);

        return response()->json([
            'massage' =>'data updated',
            'data' => $employee
        ],200);
    }
}

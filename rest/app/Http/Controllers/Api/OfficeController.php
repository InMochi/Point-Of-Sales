<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Office;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class OfficeController extends Controller
{
    public function all()
    {
        return Office::all(); 
    }

    // get all transaction
    public function index (Request $request)
    {
        $search = $request->query('search');
        $query = Office::query();

        
        if($search){
            $query->where('city', 'like', "%{$search}%")
            ->orWhere('country','like', "%{$search}%")  
            ->orWhere('officeCode','like', "%{$search}%");
        }

        $perPage = $request->get('per_page',20);
        $office = $query->paginate($perPage);
        return response()->json($office);
    }

   
    public function show ($officeCode)
    {
        $office = Office::find($officeCode);

        if (!$office) {
            return response()->json(['message' => 'id not found'],404);
        }

        return response()->json([
            'data' => $office
        ],200);

    }

    public function destroy ($officeCode){
        $delOffice = Office::find($officeCode);

        if (!$delOffice) {
            return response()->json(['message' => 'id not found'],404);
        }
        $delOffice->delete();
        return response()->json(['message' => 'Transaction is deleteed']);
    } 


    public function store (Request $request)
    {
        
        $validated = $request->validate([
            'city' => 'required|string',
            'phone' => 'required|string|regex:/^\+[\d\s]+$/',
            'AddressLine1' => 'required|string',
            'AddressLine2' => 'nullable|string',
            'state' => 'required|string',
            'country' => 'required|string',
            'postalCode' => 'required|string',
            'territory' => 'required|string',
        ]);
        
        $currentCount = Office::count(); 

        $generatedOfficeCode = 'OFF-' . date('dmy') . str_pad($currentCount + 1, 6, '0', STR_PAD_LEFT);

        $validated['officeCode'] = $generatedOfficeCode;

        $office = Office::create($validated);

        return response()->json([
            'message' => 'is created',
            'data' => [
                'officeCode' => $office->officeCode,
                'city' => $office->city,
                'phone' => $office->phone,
                'AddressLine1' => $office->AddressLine1,
                'AddressLine2' => $office->AddressLine2,
                'state' => $office->state,
                'country' => $office->country,
                'postalCode' => $office->postalCode,
                'territory' => $office->territory,
            ]
        ],201);
    }



    public function update ( Request $request,$officeCode)
    {
        $office = Office::find($officeCode);

        if (!$office) {
            return response()->json(['message' => 'id not found'],404);
        }

        $validated =  $request->validate([
            'city' => 'required|string',
            'phone' => 'required|string|regex:/^\+[\d\s]+$/',
            'AddressLine1' => 'required|string',
            'AddressLine2' => 'nullable|string',
            'state' => 'required|string',
            'country' => 'required|string',
            'postalCode' => 'required|string',
            'territory' => 'required|string',
        ]);

        $office->update($validated);

        return response()->json([
            "message" => "updated",
            "data" => $office
        ],200);
    }
}

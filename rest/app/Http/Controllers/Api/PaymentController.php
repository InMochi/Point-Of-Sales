<?php

namespace App\Http\Controllers\Api;

use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use App\Models\Payment;
class PaymentController extends Controller
{
    public function index (Request $request)
    {
        $search = $request->query('search');
        $query = Payment::query();

    
        if($search){
            $query->where('checkNumber', 'like', "%{$search}%")
            ->orWhere('amount','like', "%{$search}%");
        }

        $perPage = $request->get('per_page',15);
        $payment = $query->paginate($perPage);
        return response()->json($payment);
    }

   
    public function show ($checkNumber)
    {
        $payment = Payment::where('checkNumber', $checkNumber)->first();

        if (!$payment) {
            return response()->json(['message' => 'id not found'],404);
        }

        return response()->json([
            'data' => $payment
        ],200);
    }

    public function destroy ($checkNumber){
        
        $payment = Payment::where('checkNumber', $checkNumber)->first();

        if (!$payment) {
            return response()->json(['message' => 'id not found'],404);
        }

        $payment->delete();

        return response()->json(['message' => 'payment is deleteed']);
    } 


    public function store (Request $request)
    {
        
        $validated = $request->validate([
        'customerNumber'=> 'required', 
        'paymentDate'=> 'required', 
        'amount'=> 'required', 
        ]);
        
        $currentCount = Payment::count(); 

        $generateCheck = 'ORN-' . date('dmy') . str_pad($currentCount + 1, 4, '0', STR_PAD_LEFT);

        $validated['checkNumber'] = $generateCheck;

        $payment = Payment::create($validated);

        return response()->json([
            'message' => 'is created',
            'data' => [
                'customerNumber' => $payment->customerNumber,
                'checkNumber' => $payment->checkNumber,
                'paymentDate' => $payment->paymentDate,
                'amount' => $payment->amount,
            ]
        ],201);
    }



    public function update ( Request $request,$checkNumber)
    {
        $payment = Payment::where('checkNumber', $checkNumber)->first();

        if (!$payment) {
            return response()->json(['message' => 'id not found'],404);
        }

        $validated =  $request->validate([
            'customerNumber'=> 'required ', 
            'paymentDate'=> 'required', 
            'amount'=> 'required', 
        ]);

        $payment->update($validated);

        return response()->json([
            "message" => "updated",
            "data" => $payment
        ],200);
    }
}

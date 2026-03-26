<?php

namespace App\Http\Controllers\Api;

use App\Models\OrderDetail;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;

class OrderDetailController extends Controller
{
    public function index (Request $request)
    {
        $search = $request->query('search');
        $query = OrderDetail::query();

        
        if($search){
            $query->where('orderNumber', 'like', "%{$search}%")
            ->orWhere('productCode','like', "%{$search}%");
        }

        $perPage = $request->get('per_page',15);
        $detail = $query->paginate($perPage);
        return response()->json($detail);
    }

   
    public function show ($orderNumber)
    {
        $detail = OrderDetail::where('orderNumber', $orderNumber)->get();

        if (!$detail) {
            return response()->json(['message' => 'id not found'],404);
        }

        return response()->json([
            'data' => $detail
        ],200);
    }

    public function destroy ($orderNumber){
        
        $detail = OrderDetail::where('orderNumber', $orderNumber)->first();

        if (!$detail) {
            return response()->json(['message' => 'id not found'],404);
        }

        $detail->delete();

        return response()->json(['message' => 'details is deleteed']);
    } 


    public function store (Request $request)
    {
        
        $validated = $request->validate([
        'orderNumber'=> 'required', 
        'productCode'=> 'required', 
        'quantityOrdered'=> 'required', 
        'priceEach'=> 'required', 
        'orderLineNumber'=> 'required', 
        ]);

        $detail = OrderDetail::create($validated);

        return response()->json([
            'message' => 'is created',
            'data' => [
                'orderNumber' => $detail->orderNumber,
                'productCode' => $detail->productCode,
                'quantityOrdered' => $detail->quantityOrdered,
                'priceEach' => $detail->priceEach,
                'orderLineNumber' => $detail->orderLineNumber,
            ]
        ],201);
    }



    public function update ( Request $request,$orderNumber)
    {
        $detail = OrderDetail::where('orderNumber', $orderNumber)->first();

        if (!$detail) {
            return response()->json(['message' => 'id not found'],404);
        }

        $validated =  $request->validate([
            'orderNumber'=> 'required', 
            'productCode'=> 'required', 
            'quantityOrdered'=> 'required', 
            'priceEach'=> 'required', 
            'orderLineNumber'=> 'required', 
        ]);

        $detail->update($validated);

        return response()->json([
            "message" => "updated",
            "data" => $detail
        ],200);
    }
}

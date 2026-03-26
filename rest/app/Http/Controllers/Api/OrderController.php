<?php

namespace App\Http\Controllers\Api;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\OrderDetail;

class OrderController extends Controller
{
    public function all()
    {
        return Order::get();
    }

    public function index(Request $request)
    {
        $search = $request->query('search');
        $query = Order::query();

        if ($search) {
            $query
                ->where('orderNumber', 'like', "%{$search}%")
                ->orWhere('status', 'like', "%{$search}%")
                ->orWhere('customerNumber', 'like', "%{$search}%");
        }

        $perPage = $request->get('per_page', 15);
        $order = $query->paginate($perPage);
        return response()->json($order);
    }

    public function show($orderNumber)
    {
        $order = Order::find($orderNumber);

        if (!$order) {
            return response()->json(['message' => 'id not found'], 404);
        }

        return response()->json([
            'data' => $order,
        ],200);
    }

    public function destroy($orderNumber)
    {
        $order = Order::find($orderNumber);

        if (!$order) {
            return response()->json(['message' => 'id not found'], 404);
        }

        $order->delete();

        return response()->json(['message' => 'Order is deleteed']);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'orderDate'      => 'required',
            'requiredDate'   => 'required',
            'shippedDate'    => 'required',
            'status'         => 'required',
            'comments'       => 'required',
            'customerNumber' => 'required',

            'items'                   => 'required|array',
            'items.*.productCode'     => 'required',
            'items.*.quantityOrdered' => 'required',
            'items.*.priceEach'       => 'required',
        ]);

        return DB::transaction(function () use ($validated, $request) {
            
            $currentCount = Order::count(); 
            $generatedOrderNum = 'ORN-' . date('dmy') . str_pad($currentCount + 1, 4, '0', STR_PAD_LEFT);
            
            $order = Order::create([
                'orderNumber'    => $generatedOrderNum,
                'orderDate'      => $validated['orderDate'],
                'requiredDate'   => $validated['requiredDate'],
                'shippedDate'    => $validated['shippedDate'],
                'status'         => $validated['status'],
                'comments'       => $validated['comments'],
                'customerNumber' => $validated['customerNumber'],
            ]);

            foreach ($request->items as $index => $item ) {
                OrderDetail::create([
                    'orderNumber'     => $order->orderNumber,
                    'productCode'     => $item['productCode'], 
                    'quantityOrdered' => $item['quantityOrdered'],
                    'priceEach'       => $item['priceEach'],
                    'orderLineNumber' => $index + 1,
                ]);
            }

            return response()->json([
                'data' => $order,
                'detail' =>($request->items)
            ],201);
        });
        
    }

    public function update(Request $request, $orderNumber)
    {
        $order = Order::find($orderNumber);

        if (!$order) {
            return response()->json(['message' => 'id not found'], 404);
        }

        $validated = $request->validate([
            'orderDate' => 'required',
            'requiredDate' => 'required',
            'shippedDate' => 'required',
            'status' => 'required',
            'comments' => 'required',
            'customerNumber' => 'required',
        ]);

        $order->update($validated);

        return response()->json([
            'message' => 'updated',
            'data' => $order,
        ],200,);
    }
}

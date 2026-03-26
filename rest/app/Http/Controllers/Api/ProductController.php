<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Product;
use Illuminate\Http\Request;

class ProductController extends Controller
{
    public function all() 
    {
        return Product::get();
    }

    public function index (Request $request)
    {
        $search = $request->query('search');
        $query = Product::query();

        
        if($search){
            $query->where('productName', 'like', "%{$search}%")
            ->orWhere('productDescription','like', "%{$search}%")
            ->orWhere('productCode','like', "%{$search}%")
            ->orWhere('productLine','like', "%{$search}%");
        }

        $perPage = $request->get('per_page',20);
        $product = $query->paginate($perPage);
        return response()->json($product);
    }

   
    public function show ($productCode)
    {
        $productCode = Product::find($productCode);

        if (!$productCode) {
            return response()->json(['message' => 'id not found'],404);
        }

        return response()->json([
            'data' => $productCode
        ],200);

    }

    public function destroy ($productCode){
        $delProduct = Product::find($productCode);

        if (!$delProduct) {
            return response()->json(['message' => 'id not found'],404);
        }

        $delProduct->delete();
        return response()->json(['message' => 'product is deleteed']);
    } 


    public function store (Request $request)
    {
        
        $validated = $request->validate([
            'productName' => "required", 
            'productLine' => "nullable", 
            'productScale' => "required", 
            'productDescription' => "required", 
            'quantityInStock' => "required", 
            'buyPrice' => "required", 
            'MSRP' => "required",
        ]);
        
        $currentCount = Product::count(); 

        $generatedProduct = 'PRD-' . str_pad($currentCount + 1, 4, '0', STR_PAD_LEFT);

        $validated['productCode'] = $generatedProduct;

        $product = Product::create($validated);

        return response()->json([
            'message' => 'is created',
            'data' => [
            'productCode' => $product->productCode,
            'productName' => $product->productName,
            'productLine' =>  $product->productLine,
            'productScale' => $product->productScale,
            'productDescription' =>  $product->productDescription, 
            'quantityInStock' =>  $product->quantityInStock,
            'buyPrice' =>  $product->buyPrice,
            'MSRP' =>  $product->productCode,
            ]
        ],201);
    }



    public function update ( Request $request,$productCode)
    {
        $productCode = Product::find($productCode);

        if (!$productCode) {
            return response()->json(['message' => 'id not found'],404);
        }

        $validated =  $request->validate([
            'productName' => "required", 
            'productLine' => "required", 
            'productScale' => "required", 
            'productDescription' => "required", 
            'quantityInStock' => "required", 
            'buyPrice' => "required", 
            'MSRP' => "required",
        ]);

        $productCode->update($validated);

        return response()->json([
            "message" => "updated",
            "data" => $productCode
        ],200);
    }
}

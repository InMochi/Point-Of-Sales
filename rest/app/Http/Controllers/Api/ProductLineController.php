<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ProductLine;
use Illuminate\Http\Request;

class ProductLineController extends Controller
{
    public function all()
    {
        return ProductLine::select(['productLine', 'textDescription'])->get();
    }

    public function index (Request $request)
    {
        $search = $request->query('search');
        $query = ProductLine::query();

        
        if($search){
            $query->where('textDescription', 'like', "%{$search}%")
            ->orWhere('htmlDescription','like', "%{$search}%")
            ->orWhere('productLine','like', "%{$search}%");
        }

        $perPage = $request->get('per_page',20);
        $productLine = $query->paginate($perPage);
        return response()->json($productLine);
    }

   
    public function show ($productLine)
    {
        $productLine = ProductLine::find($productLine);

        if (!$productLine) {
            return response()->json(['message' => 'id not found'],404);
        }

        return response()->json([
            'data' => $productLine
        ],200);

    }

    public function destroy ($productLine){
        $delProductLine = ProductLine::find($productLine);

        if (!$delProductLine) {
            return response()->json(['message' => 'id not found'],404);
        }
        $delProductLine->delete();
        return response()->json(['message' => 'productLine is deleteed']);
    } 


    public function store (Request $request)
    {
        
        $validated = $request->validate([
            'textDescription' => "required",
            'htmlDescription'=> "required", 
            'image' => "required", 
        ]);
        
        $currentCount = ProductLine::count(); 

        $generatedProductLine = 'PL-' . date('dmy') . str_pad($currentCount + 1, 4, '0', STR_PAD_LEFT);

        $validated['productLine'] = $generatedProductLine;

        $productLine = ProductLine::create($validated);

        return response()->json([
            'message' => 'is created',
            'data' => [
                'productLine' => $productLine->productLine,
                'textDescription' => $productLine->textDescription,
                'htmlDescription' => $productLine->htmlDescription,
                'image' => $productLine->image,
            ]
        ],201);
    }



    public function update ( Request $request,$productLine)
    {
        $productLine = ProductLine::find($productLine);

        if (!$productLine) {
            return response()->json(['message' => 'id not found'],404);
        }

        $validated =  $request->validate([
            'textDescription' => 'required',
            'htmlDescription'=> 'required', 
            'image' => 'required', 
        ]);

        $productLine->update($validated);

        return response()->json([
            "message" => "updated",
            "data" => $productLine
        ],200);
    }
}

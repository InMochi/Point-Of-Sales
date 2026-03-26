<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\OfficeController;
use App\Http\Controllers\Api\EmployeeController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\CustomerController;
use App\Http\Controllers\Api\ProductLineController;
use App\Http\Controllers\Api\ProductController;
use App\Http\Controllers\Api\OrderController;
use App\Http\Controllers\Api\PaymentController;
use App\Http\Controllers\Api\OrderDetailController;




Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');


// Auth API
Route::prefix('auth')->group(function () {
    // Public Auth Route       
    Route::post('/register', [AuthController::class, 'register']);
    Route::post('/login', [AuthController::class, 'login']);

    // Protected Auth Route
    Route::middleware('auth:sanctum')->group(function () {
        Route::post('/logout', [AuthController::class, 'logout']);
        Route::post('/profile', [AuthController::class, 'profile']);
    });
    
});

 
// Public Office Route
Route::get('/office',[OfficeController::class, 'index']);
Route::get('/office/all',[OfficeController::class, 'all']);
Route::get('/office/{officeCode}',[OfficeController::class, 'show']);

// Public Employee Route
Route::get('/employee', [EmployeeController::class, 'index']);
Route::get('/employee/all',[EmployeeController::class, 'all']);
Route::get('/employee/{employeeNumber}', [EmployeeController::class,'show']);

//Public Customer Route
Route::get('/customer', [CustomerController::class, 'index']);
Route::get('/customer/all', [CustomerController::class, 'all']);
Route::get('/customer/{customerNumber}',[CustomerController::class, 'show']);

//Public ProductLine Route
Route::get('/productl', [ProductLineController::class, 'index']);
Route::get('/productl/all',[ProductLineController::class, 'all']);
Route::get('/productl/{productLine}',[ProductLineController::class, 'show']);

// Public Product Route
Route::get('/product',[ProductController::class, 'index']);
Route::get('/product/all',[ProductController::class, 'all']);
Route::get('/product/{productCode}',[ProductController::class, 'show']);

// Public Order Route
Route::get('/order',[OrderController::class, 'index']);
Route::get('/order/all',[OrderController::class, 'all']);
Route::get('/order/{orderNumber}',[OrderController::class, 'show']);

// Public Payment Route
Route::get('/payment',[PaymentController::class, 'index']);
Route::get('/payment/{checkNumber}',[PaymentController::class, 'show']);


// Public OrderDetail Route
Route::get('/detail',[OrderDetailController::class, 'index']);
Route::get('/detail/{orderNumber}',[OrderDetailController::class, 'show']);



//  Protected Route
Route::middleware('auth:sanctum')->group(function () {

    // Office Route
    Route::delete('/office/{officeCode}',[OfficeController::class, 'destroy']);
    Route::post('/office',[OfficeController::class, 'store']);
    Route::post('/office/{officeCode}',[OfficeController::class, 'update']);

    // Employee Route
    Route::delete('/employee/{employeeNumber}', [EmployeeController::class, 'destroy']);
    Route::post('/employee', [EmployeeController::class, 'store']);
    Route::post('/employee/{employeeNumber}',[EmployeeController::class,'update']);

    // Customer Route
    Route::post('/customer',[CustomerController::class, 'store']);
    Route::post('/customer/{customerNumber}',[CustomerController::class, 'update']);
    Route::delete('/customer/{customerNumber}',[CustomerController::class, 'destroy']);

    // ProductLine Route
    Route::delete('/productl/{productLine}',[ProductLineController::class, 'destroy']);
    Route::post('/productl',[ProductLineController::class, 'store']);
    Route::post('/productl/{productLine}',[ProductLineController::class, 'update']);

    // Product Route
    Route::delete('/product/{productCode}',[ProductController::class, 'destroy']);
    Route::post('/product',[ProductController::class, 'store']);
    Route::post('/product/{productCode}',[ProductController::class, 'update']);

    // Order Route
    Route::delete('/order/{orderNumber}',[OrderController::class, 'destroy']);
    Route::post('/order',[OrderController::class, 'store']);
    Route::post('/order/{orderNumber}',[OrderController::class, 'update']);

    // Payment Route
    Route::delete('/payment/{checkNumber}',[PaymentController::class, 'destroy']);
    Route::post('/payment',[PaymentController::class, 'store']);
    Route::post('/payment/{checkNumber}',[PaymentController::class, 'update']);

    // OrderDetail Route
    Route::delete('/detail/{orderNumber}',[OrderDetailController::class, 'destroy']);
    Route::post('/detail',[OrderDetailController::class, 'store']);
    Route::post('/detail/{orderNumber}',[OrderDetailController::class, 'update']);
});



// Just For Example

// Route::post('/logout', function (Request $request) {
//     $request->user()->currentAccessToken()->delete();
//     return response()->json([
//         'message' => 'loged out'
//     ]);
// })->middleware('auth:sanctum');

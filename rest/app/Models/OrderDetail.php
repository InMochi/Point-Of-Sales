<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use App\Models\Order;
use App\Models\Product;
use Illuminate\Database\Eloquent\Model;

class OrderDetail extends Model
{

    use HasFactory;

    protected $table = 'order_details';

    protected $primaryKey = 'orderNumber';

    protected $keyType = 'string'; 

    public $incrementing = false;

    public $timestamps = true;

    protected $fillable = [
    'orderNumber', 
    'productCode', 
    'quantityOrdered', 
    'priceEach', 
    'orderLineNumber'
    ];

    public function order()
    {
        return $this->belongsTo(Order::class,'orderNumber','orderNumber');
    }

    public function product()
    {
        return $this->belongsTo(Product::class,'productCode','productCode');
    }
}

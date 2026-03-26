<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use App\Models\ProductLine;
use App\Models\OrderDetail;

class Product extends Model
{


    use HasFactory;

    protected $table = 'products';

    protected $primaryKey = 'productCode';
    
    protected $keyType = 'string'; 
    
    public $incrementing = false;

    public $timestamps = true;

    protected $fillable = [
        'productCode', 
        'productName', 
        'productLine', 
        'productScale', 
        'productDescription', 
        'quantityInStock', 
        'buyPrice', 
        'MSRP',
    ];

    public function productLine () {
        return $this->belongsTo(ProductLine::class, 'ProductLine' , 'ProductLine');
    }

    public function orderDetails ()
    {
        return $this->hasMany(OrderDetail::class, 'productCode','productCode');
    }
}

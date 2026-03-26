<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use App\Models\Customers;
use App\Models\OrderDetail;

class Order extends Model
{
    use HasFactory;
    
    protected $table = 'orders';

    protected $primaryKey = 'orderNumber';

    protected $keyType = 'string';

    public $incrementing = false;

    public $timestamps = true;

    protected $fillable = [
        'orderNumber', 
        'orderDate', 
        'requiredDate', 
        'shippedDate', 
        'status', 
        'comments', 
        'customerNumber',
    ];  

    public function customer ()
    {
        return $this->belongsTo(Customers::class, 'customerNumber', 'customerNumber');
    }

    public function orderDetails ()
    {
        return $this->hasMany(OrderDetail::class, 'orderNumber','orderNumber');
    }

}

<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Models\Customers;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Payment extends Model
{
    use HasFactory;

    protected $table = 'payments';

    protected $primaryKey = 'customerNumber';

    protected $keyType = 'string';

    public $incrementing = false;

    public $timestamps = true;

    protected $fillable = [
        'customerNumber', 
        'checkNumber', 
        'paymentDate', 
        'amount',
    ];

    public function customer ()
    {
        return $this->belongsTo(Customers::class, 'customerNumber', 'customerNumber');
    }
}

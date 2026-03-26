<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Models\Employee;
use App\Models\Order;
use App\Models\Payment;
use Illuminate\Database\Eloquent\Factories\HasFactory;



class Customers extends Model
{
    use HasFactory;
    
    protected $table = 'customers';

    protected $primaryKey = 'customerNumber';
    
    protected $keyType = 'string'; 
    
    public $incrementing = false;

    public $timestamps = true;

    protected $fillable = [
        'customerNumber',
        'customerName',
        'contactLastName', 
        'contactFirstName', 
        'phone', 
        'addressLine1', 
        'addressLine2', 
        'city', 
        'state', 
        'postalCode', 
        'country',
        'salesRepEmployeeNumber', 
        'creditLimit',
    ];

    public function employee ()
    {
        return $this->belongsTo(Employee::class, 'salesRepEmployeeNumber', 'employeeNumber');
    }

    public function orders()
    {
        return $this->hasMany(Order::class, 'customerNumber', 'customerNumber');
    }

    public function payments()
    {
        return $this->hasMany(Payment::class, 'customerNumber', 'customerNumber');
    }
}

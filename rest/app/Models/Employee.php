<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Models\Office;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Employee extends Model
{
    use HasFactory;

    protected $table = 'employees';

    protected $primaryKey = 'employeeNumber';
    
    protected $keyType = 'string'; 
    
    public $incrementing = false;

    public $timestamps = true;


    protected $fillable = [
        'employeeNumber', 
        'lastName',
        'firstName', 
        'extension', 
        'email', 
        'officeCode', 
        'reportsTo', 
        'jobTitle',
    ];

    public function office ()
    {
        return $this->belongsTo(Office::class, 'officeCode', 'officeCode');
    }

    // self relation
    public function leader()
    {
        return $this->belongsTo(Employee::class, 'reportsTo', 'employeeNumber');
    }

    
}

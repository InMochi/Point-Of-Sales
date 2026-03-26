<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Models\Employee;
use Illuminate\Database\Eloquent\Factories\HasFactory;

// this libary is used to generate data


class Office extends Model
{
    use HasFactory;
    
    protected $table = 'offices';

    protected $primaryKey = 'officeCode';

    protected $keyType = 'string';

    public $incrementing = false;

    public $timestamps = true;

    protected $fillable = [
        'officeCode',
        'city',
        'phone',
        'AddressLine1',
        'AddressLine2',
        'state',
        'country',
        'postalCode',
        'territory'
    ];

    public function employees ()
    {
        return $this->hasMany(Employee::class, 'officeCode', 'officeCode');
    }
}

<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;


class ProductLine extends Model
{
    use HasFactory;

    protected $table = 'product_lines';

    protected $primaryKey = 'productLine';
    
    protected $keyType = 'string'; 
    
    public $incrementing = false;

    public $timestamps = true;


    protected $fillable = [
        'productLine', 
        'textDescription',
        'htmlDescription', 
        'image', 
    ];
}

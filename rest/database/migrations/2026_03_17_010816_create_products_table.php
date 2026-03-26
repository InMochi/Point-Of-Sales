<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('products', function (Blueprint $table) {
            $table->string('productCode')->primary();
            $table->string('productName');
            $table->string('productLine')->nullable();
            $table->foreign('productline')
            ->references('productLine')
            ->on('product_lines')
            ->onDelete('cascade');
            $table->string('productScale');
            $table->text('productDescription');
            $table->string('quantityInStock');
            $table->integer('buyPrice');
            $table->string('MSRP');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('products');
    }
};

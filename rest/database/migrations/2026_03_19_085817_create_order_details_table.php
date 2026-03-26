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
        Schema::create('order_details', function (Blueprint $table) {
            $table->string('orderNumber');
            $table->string('productCode');
            $table->primary(['orderNumber','productCode']);
            $table->foreign('orderNumber')
            ->references('orderNumber')
            ->on('orders')
            ->onDelete('cascade');
            $table->foreign('productCode')
            ->references('productCode')
            ->on('products')
            ->onDelete('cascade');
            $table->integer('quantityOrdered');
            $table->decimal('priceEach', 10,2);
            $table->integer('orderLineNumber');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('order_details');
    }
};

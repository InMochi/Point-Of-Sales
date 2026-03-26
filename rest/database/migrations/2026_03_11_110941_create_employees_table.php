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
        Schema::create('employees', function (Blueprint $table) {
            $table->string('employeeNumber')->primary();
            $table->string('lastName',50);
            $table->string('firstName',50)->nullable();
            $table->string('extension',50);
            $table->string('email',50);

            // Relation to officeCode Table
            $table->string('officeCode');
            
            $table->foreign('officeCode')
            ->references('officeCode')
            ->on('offices');

            $table->string('reportsTo',50)->nullable();
            $table->string('jobTitle',255);
            
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('employees');
    }
};

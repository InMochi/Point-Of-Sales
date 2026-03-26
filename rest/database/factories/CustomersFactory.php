<?php

namespace Database\Factories;

use App\Models\Customers;
use App\Models\Employee;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Customers>
 */
class CustomersFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public static $seq = 0; 

    public function definition(): array
    {
        $count = self::$seq++;

        $generateCustomerNumber = 'CM-' . str_pad($count + 1, 4, '0' , STR_PAD_LEFT);

        return [
            'customerNumber' => $generateCustomerNumber,
            'customerName' => $this->faker->userName(),
            'contactLastName' => $this->faker->lastName(), 
            'contactFirstName' => $this->faker->firstName(), 
            'phone' => $this->faker->phoneNumber(), 
            'addressLine1' => $this->faker->streetAddress(), 
            'addressLine2' => $this->faker->secondaryAddress() , 
            'city' => $this->faker->city(), 
            'state' => $this->faker->country(), 
            'postalCode' => $this->faker->postcode(), 
            'country' => $this->faker->country(),
            'salesRepEmployeeNumber' => Employee::inRandomOrder()->first()?->employeeNumber ?? Employee::factory(), 
            'creditLimit' => $this->faker->numberBetween(1, 1000),
        ];
    }
}

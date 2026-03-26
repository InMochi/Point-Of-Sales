<?php

namespace Database\Factories;

use App\Models\Office;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Office>
 */
class OfficeFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */

    protected static $seq = 0;

    public function definition(): array
    {
        $num = self::$seq++;

        $generatedOfficeCode = 'OFF-' . date('dmy') . str_pad($num + 1, 6, '0', STR_PAD_LEFT);


        return [
            'officeCode' => $generatedOfficeCode,
            'city' => $this->faker->city(),
            'phone' => $this->faker->phoneNumber(),
            'AddressLine1' => $this->faker->streetAddress(),
            'AddressLine2' => $this->faker->secondaryAddress(),
            'state' => $this->faker->state(),
            'country' => substr($this->faker->country(), 0, 10),
            'postalCode' => $this->faker->postcode(),
            'territory' =>substr($this->faker->city(),0,10),
        ];
    }
}

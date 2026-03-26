<?php

namespace Database\Factories;

use App\Models\Employee;
use App\Models\Office;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Employee>
 */
class EmployeeFactory extends Factory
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
        
        $generateEmployeeNum = 'EMP-' . str_pad($num + 1, 6, '0', STR_PAD_LEFT);

        return [
            'employeeNumber' => $generateEmployeeNum,
            'lastName' => $this->faker->lastName(),
            'firstName' => $this->faker->firstName(),
            'extension' => $this->faker->fileExtension(),
            'email' => $this->faker->unique()->safeEmail(),
            'officeCode' => Office::inRandomOrder()->first()?->officeCode ?? Office::factory(),
            'reportsTo' => $this->faker->optional()->randomElement(Employee::pluck('employeeNumber')->toArray()),
            'jobTitle' => $this->faker->jobTitle(),
        ];
    }
}

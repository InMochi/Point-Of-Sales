<?php

namespace Database\Factories;

use App\Models\ProductLine;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Model>
 */
class ProductFactory extends Factory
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

        $generatedProduct = 'PRD-' . str_pad($num + 1, 4, '0', STR_PAD_LEFT);

        return [
            'productCode'        => $generatedProduct,
            'productName'        => $this->faker->word(), 
            'productLine'        => ProductLine::inRandomOrder()->first()?->productLine ?? ProductLine::factory(),
            'productScale'       => $this->faker->randomElement(['1:10', '1:12', '1:18', '1:24', '1:50']), 
            'productDescription' => $this->faker->paragraph(), 
            'quantityInStock'    => $this->faker->numberBetween(1, 1000), 
            'buyPrice'           => $this->faker->randomFloat(1, 2000), 
            'MSRP'               => $this->faker->randomFloat(1, 2000), 
        ];
    }
}

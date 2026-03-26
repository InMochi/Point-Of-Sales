<?php

namespace Database\Factories;

use App\Models\ProductLine;
use Illuminate\Database\Eloquent\Factories\Factory;
use PHPUnit\TextUI\XmlConfiguration\Logging\TeamCity;

/**
 * @extends Factory<ProductLine>
 */
class ProductLineFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */

    public static $seq = 0;

    public function definition(): array
    {
        $num= self::$seq++;

        $generatedProductLine = 'PL-' . date('dmy') . str_pad($num + 1, 4, '0', STR_PAD_LEFT);

        return [
            'productLine'  => $generatedProductLine,
            'textDescription' => $this->faker->company(), 
            'htmlDescription' => '<h1>' . $this->faker->sentence(3) . '</h1><p>' . $this->faker->paragraph(2) . '</p>', 
            'image' => $this->faker->imageUrl(640, 480, 'products', true), 
        ];
    }
}

<?php

use App\Models\Pizza;
use App\Models\User;

beforeEach(function () {
    $this->user = User::factory()->create();
    $this->pizza = Pizza::factory()->create(['user_id' => $this->user->id, 'status' => 'Ordered']);
});

test('dashboard shows live stats', function () {
    $this->actingAs($this->user)
        ->get('/dashboard')
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('Dashboard')
            ->where('stats.total', 1)
            ->where('stats.active', 1)
            ->where('stats.by_status.Ordered', 1)
            ->has('recent', 1)
            ->where('shop.active_orders', 1)
        );
});

test('pizzas list is displayed for authenticated users', function () {
    $this->actingAs($this->user)->get('/pizzas')->assertOk();
});

test('pizza edit page is displayed', function () {
    $this->actingAs($this->user)->get("/pizzas/{$this->pizza->id}")->assertOk();
});

test('pizza status can be updated', function () {
    $this->actingAs($this->user)
        ->from("/pizzas/{$this->pizza->id}")
        ->patch("/pizzas/{$this->pizza->id}", ['status' => 'Baking'])
        ->assertRedirect("/pizzas/{$this->pizza->id}");

    expect($this->pizza->fresh()->status)->toBe('Baking');
});

test('invalid pizza status is rejected', function () {
    $this->actingAs($this->user)
        ->patch("/pizzas/{$this->pizza->id}", ['status' => 'Burnt'])
        ->assertSessionHasErrors('status');
});

test('public order page is displayed', function () {
    $this->get("/order/{$this->pizza->id}")->assertOk();
});

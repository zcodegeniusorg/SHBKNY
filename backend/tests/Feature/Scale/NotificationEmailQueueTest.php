<?php

use App\Models\User;
use App\Support\Notifications\NotificationService;
use App\Support\Notifications\SendNotificationEmail;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Bus;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Queue;

uses(RefreshDatabase::class);

it('queues the notification email instead of sending it inline', function () {
    Queue::fake();
    Mail::fake();
    $user = User::factory()->create(['email' => 'q@example.test']);

    $n = NotificationService::send($user, 'order.placed', 'Title', 'Body');

    expect($n->exists)->toBeTrue();
    Queue::assertPushed(SendNotificationEmail::class, fn ($j) => $j->to === 'q@example.test' && $j->subject === 'Title' && $j->body === 'Body');
    Mail::assertNothingSent();
});

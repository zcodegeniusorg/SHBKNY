<?php

use App\Support\Search\ArabicText;

it('normalizes hamza, teh marbuta, alef maqsura and digits', function () {
    expect(ArabicText::normalize('آيفون'))->toBe(ArabicText::normalize('ايفون'));
    expect(ArabicText::normalize('السالمية'))->toBe(ArabicText::normalize('السالميه'));
    expect(ArabicText::normalize('مستشفى'))->toBe(ArabicText::normalize('مستشفي'));
    expect(ArabicText::normalize('أحمد'))->toBe('احمد');
    expect(ArabicText::normalize('آيفون ١٥'))->toBe('ايفون 15');
});

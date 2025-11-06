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
        Schema::table('users', function (Blueprint $table) {
    if (!Schema::hasColumn('users', 'nickname')) {
        $table->string('nickname', 50)->nullable()->after('name');
    }
    if (!Schema::hasColumn('users', 'bio')) {
        $table->string('bio', 200)->nullable()->after('nickname');
    }
    if (!Schema::hasColumn('users', 'icon_url')) {
        $table->string('icon_url')->nullable()->after('bio');
    }
    if (!Schema::hasColumn('users', 'banner_url')) {
        $table->string('banner_url')->nullable()->after('icon_url');
    }
});
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn(['nickname', 'bio', 'icon_url', 'banner_url']);
        });
    }
};

<!DOCTYPE html>
<html lang="ja">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Laravel + React</title>
    <meta name="csrf-token" content="{{ csrf_token() }}">
    @vite('resources/ts/app.tsx')
</head>
<body>
    <div id="app"></div>
</body>
</html>

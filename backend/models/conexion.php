<?php
    $servidor = "localhost";
    $bd = "minimarket";
    $usuario = "root";
    $clave = "";

    $conexion = mysqli_connect($servidor,$usuario, $clave) or die("No se conecto a mysql");

    mysqli_select_db($conexion, $bd) or die("No se encontro la base de datos");
?>
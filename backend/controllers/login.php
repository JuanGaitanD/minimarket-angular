<?php
    header('Access-Control-Allow-Origin: *');
    header('Access-Control-Allow-Header: Origin, X-Requested-with, Content-Type, Accept');

    require_once("../models/conexion.php");
    require_once("../models/login.php");

    $email = $_GET['email'];
    $clave = sha1($_GET['clave']);

    $login = new Login($conexion);

    $vec = $login->consulta($email, $clave);
    
    $json = json_encode($vec);
    echo $json;
    header('Content-Type: application/json');
?>
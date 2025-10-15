<?php
    header('Access-Control-Allow-Origin: *');
    header('Access-Control-Allow-Header: Origin, X-Requested-with, Content-Type, Accept');

    require_once("../models/conexion.php");
    require_once("../models/clientes.php");

    $control = $_GET['control'];

    $cliente = new Clientes($conexion);

    switch($control){
        case "consultar":
            $vec = $cliente->consulta();
        break;
        case "insertar":
            //$json = file_get_contents('php://input');
            $json = '{"nombre":"pepita","telefono":"3213465","correo":"andrespip@gmail.com"}';
            $params = json_decode($json);

            $vec = $cliente->insertar($params);
            header('Content-Type: application/json');
        break;
/*
        case "editar":
            $id_cliente = $_POST['cliente'];
            $id_vendendor = $_POST['vendedor'];
            $fecha_venta = $_POST['fecha_venta'];
            $total = $_POST['total'];
            $id = $_POST['id'];

            $json = '{"id_cliente": $id_cliente, "id_vendedor": $id_vendedor, "fecha_venta": "$fecha_venta", "total": $total }';
            /*$id = 26;
            $json = '{"id_cliente": 2, "id_vendedor": 3, "fecha_venta": "2025-09-29", "total": 5645646 }';*/
            /*$params = json_decode($json);

            $vec = $ventas->editar($id, $params);

        break;
        case "eliminar":
            $id = $_GET['id'];
            $vec = $ventas->eliminar($id);
        break;*/
    }

    $datos = json_encode($vec);
    echo $datos;
    //header('Content-Type: application/json');
?>
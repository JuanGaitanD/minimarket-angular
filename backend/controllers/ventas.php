<?php
    header('Access-Control-Allow-Origin: *');
    header('Access-Control-Allow-Header: Origin, X-Requested-with, Content-Type, Accept');

    require_once("../models/conexion.php");
    require_once("../models/ventas.php");

    $control = $_GET['control'];

    $ventas = new Ventas($conexion);

    switch($control){
        case "consultar":
            $vec = $ventas->consulta();
        break;
        case "insertar":
            $json = file_get_contents('php://input');
            //$json = '{"id_cliente":29,"id_vendedor":3,"fecha_venta":"2025-10-07","total":100123131}';
            $params = json_decode($json);

            $vec = $ventas->insertar($params);
            header('Content-Type: application/json');
        break;
        case "editar":
            $json = file_get_contents('php://input');
            $id = $_GET['id'];
            /*$id = 26;
            $json = '{"id_cliente": 2, "id_vendedor": 3, "fecha_venta": "2025-09-29", "total": 5645646 }';*/
            $params = json_decode($json);

            $vec = $ventas->editar($id, $params);
            header('Content-Type: application/json');
        break;
        case "eliminar":
            $id = $_GET['id'];
            $vec = $ventas->eliminar($id);
            header('Content-Type: application/json');
        break;
    }

    $datos = json_encode($vec);
    echo $datos;
?>
<?php
    class Ventas{
        private $conexion;

        function __construct($conexion){
            $this->conexion = $conexion;
        }

        function consulta(){
            $con = "SELECT v.*, c.nombre AS cliente, ve.nombre AS vendedor, v.total FROM ventas v
                    INNER JOIN clientes c ON v.id_cliente = c.id_cliente
                    INNER JOIN vendedores ve ON v.id_vendedor = ve.id_vendedor
                    ORDER BY id_venta DESC";
            //$con = "SELECT * FROM ventas";
            //ejecuto la consulta
            $result = mysqli_query($this->conexion, $con);

            //creo un vector
            $vec = [];
            //lleno el vector
            while($row = mysqli_fetch_array($result)){
                $vec[] = $row;
            }

            return $vec;
        }

        function eliminar($id) : array {
            $del = "DELETE FROM ventas WHERE id_venta = $id";
            mysqli_query($this->conexion, $del) or die('no se ejecuto delete');

            $vec = [];
            $vec['resultado'] = "OK";
            $vec['mensaje'] = "Dato eliminado";

            return $vec;
        }

        function insertar($params){
            $ins = "INSERT INTO ventas(id_cliente, id_vendedor, fecha_venta, total)
                    VALUES($params->id_cliente, $params->id_vendedor, '$params->fecha_venta', $params->total)";
            mysqli_query($this->conexion, $ins) or die('no se ejecuto insertar');

            $vec = [];
            $vec['resultado'] = "OK";
            $vec['mensaje'] = "Dato registrado";

            return $vec;
        }

        function editar($id, $params){
            $upd = "UPDATE ventas SET id_cliente = $params->id_cliente, id_vendedor = $params->id_vendedor, 
                           fecha_venta = '$params->fecha_venta', total = $params->total
                    WHERE id_venta = $id";
            mysqli_query($this->conexion, $upd) or die('no se ejecuto editado');

            $vec = [];
            $vec['resultado'] = "OK";
            $vec['mensaje'] = "Dato editado";

            return $vec;
        }

    }

?>
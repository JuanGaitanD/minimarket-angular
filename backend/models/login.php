<?php
    class Login{
        private $conexion;

        function __construct($conexion){
            $this->conexion = $conexion;
        }

        function consulta($email,$clave){
            $con = "SELECT * FROM usuarios WHERE email = '$email' AND clave = '$clave'";
            $res = mysqli_query($this->conexion, $con) or die('No consulto');

            $vec = [];
            while($row = mysqli_fetch_array($res)){
                $vec[] = $row;
            }

            if($vec==[]){
                $vec[0] = array("validar"=>'no valida');
            }else{
                $vec[0]['validar'] = 'valida';
            }

            return $vec;
        }

    }

?>
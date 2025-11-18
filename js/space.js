document.addEventListener("DOMContentLoaded", function () {

    var inputBuscar = document.getElementById("inputBuscar");
    var btnBuscar = document.getElementById("btnBuscar");
    var contenedor = document.getElementById("contenedor");

    btnBuscar.addEventListener("click", function () {

        var texto = inputBuscar.value;
        texto = texto.trim();

        if (texto === "") {
            contenedor.innerHTML = "<p class='text-center text-danger'>Por favor escriba algo para buscar.</p>";
            return;
        }

        var URL = "https://images-api.nasa.gov/search?q=" + texto;

        fetch(URL)
            .then(function (resp) {
                return resp.json();
            })
            .then(function (datos) {

                var resultados = datos.collection.items;
                contenedor.innerHTML = "";

                if (resultados.length === 0) {
                    contenedor.innerHTML = "<p class='text-center text-warning'>No se encontraron imágenes.</p>";
                    return;
                }

                contenedor.innerHTML = "<div class='row' id='fila'></div>";
                var fila = document.getElementById("fila");

                for (var i = 0; i < resultados.length; i++) {
                    var item = resultados[i];

                    var data = item.data[0];
                    var link = "";
                    if (item.links && item.links[0] && item.links[0].href) {
                        link = item.links[0].href;
                    }

                    var titulo = data.title ? data.title : "Sin título";
                    var descripcion = data.description ? data.description : "Sin descripción disponible.";
                    var fecha = "Sin fecha";

                    if (data.date_created) {
                        fecha = data.date_created.substring(0, 10);
                    }

                    var tarjeta = "";
                    tarjeta += "<div class='col-md-4 mb-4'>";
                    tarjeta += "<div class='card h-100'>";
                    tarjeta += "<img src='" + link + "' class='card-img-top' alt='" + titulo + "'>";
                    tarjeta += "<div class='card-body'>";
                    tarjeta += "<h5 class='card-title'>" + titulo + "</h5>";
                    tarjeta += "<p class='card-text'>" + descripcion + "</p>";
                    tarjeta += "<p class='card-text'><small class='text-muted'>Fecha: " + fecha + "</small></p>";
                    tarjeta += "</div>";
                    tarjeta += "</div>";
                    tarjeta += "</div>";

                    fila.innerHTML += tarjeta;
                }

            })
            .catch(function (error) {
                contenedor.innerHTML = "<p class='text-center text-danger'>Ocurrió un error al buscar las imágenes.</p>";
                console.log(error);
            });
    });

});

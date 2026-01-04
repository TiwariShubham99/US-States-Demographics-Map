

let map, mapview, url
require(["esri/Map", "esri/views/MapView", "esri/layers/FeatureLayer", "esri/widgets/Legend", "esri/widgets/Search"], function(Map, MapView, FeatureLayer, Legend, Search){

    renderer = {
        type: "simple",
        field: "POP_SQMI",
        symbol: {
            type: "simple-fill",
            color: [0, 255, 0, 0.15],
            },
        visualVariables: 
            {
                type: "color",
                field: "POP_SQMI",
                stops: [
              { value: 30, color: "#b9b97bff" },
              
             
              { value: 50, color: "#2682c0ff" },
              { value: 70, color: "#131a45ff" }
            ]
            }
        
    }

    /* ---------------- POPULATION FILTER ---------------- */
        const slider = document.getElementById("popSlider");
        const popValue = document.getElementById("popValue");

        slider.addEventListener("input", () => {
            const val = slider.value;
            popValue.innerHTML = "≥ " + Number(val).toLocaleString();

            states.definitionExpression = `POPULATION >= ${val}`;
        });



    states = new FeatureLayer({
          url : "https://services.arcgis.com/P3ePLMYs2RVChkJx/ArcGIS/rest/services/USA_States_Generalized_Boundaries/FeatureServer/0",
          renderer: renderer,
          popupTemplate : {

                    outFields: ["*"],
                    title: "{STATE_NAME}",
                    content: "<b><i>Population:</i></b> {POPULATION}"

                } ,

          
        })


    map= new Map({
        basemap: "dark-gray"
    })

    mapview= new MapView({
        map: map,
        container: "mapview",
        zoom:3,
        center: [-103,44]
    })

    map.add(states);

  mapview.when(() => {

            let search = new Search({
            view: mapview,
            sources: [{
            layer: states,
            searchFields: ["STATE_NAME"],
            displayField: "STATE_NAME",
            exactMatch: false,
            outFields: ["STATE_NAME", "POPULATION"],
            name: "US States"
            }]
        })

    legend = new Legend({
        view: mapview
    })


    mapview.ui.add(legend, "bottom-right");
    mapview.ui.add("filterDiv", "top-left");
    mapview.ui.add(search, "top-left");
});

});
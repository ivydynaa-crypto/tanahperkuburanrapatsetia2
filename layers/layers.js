var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_TANAH2POLYGON_1 = new ol.format.GeoJSON();
var features_TANAH2POLYGON_1 = format_TANAH2POLYGON_1.readFeatures(json_TANAH2POLYGON_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TANAH2POLYGON_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TANAH2POLYGON_1.addFeatures(features_TANAH2POLYGON_1);
var lyr_TANAH2POLYGON_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TANAH2POLYGON_1, 
                style: style_TANAH2POLYGON_1,
                popuplayertitle: 'TANAH 2 POLYGON',
                interactive: true,
                title: '<img src="styles/legend/TANAH2POLYGON_1.png" /> TANAH 2 POLYGON'
            });
var format_TANAH1POLYGON_2 = new ol.format.GeoJSON();
var features_TANAH1POLYGON_2 = format_TANAH1POLYGON_2.readFeatures(json_TANAH1POLYGON_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TANAH1POLYGON_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TANAH1POLYGON_2.addFeatures(features_TANAH1POLYGON_2);
var lyr_TANAH1POLYGON_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TANAH1POLYGON_2, 
                style: style_TANAH1POLYGON_2,
                popuplayertitle: 'TANAH 1 POLYGON',
                interactive: true,
                title: '<img src="styles/legend/TANAH1POLYGON_2.png" /> TANAH 1 POLYGON'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr_TANAH2POLYGON_1.setVisible(true);lyr_TANAH1POLYGON_2.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_TANAH2POLYGON_1,lyr_TANAH1POLYGON_2];
lyr_TANAH2POLYGON_1.set('fieldAliases', {'id': 'id', 'TANAH 2': 'TANAH 2', 'NO_LOT': 'NO_LOT', '_NAMA_SIMATI': '_NAMA_SIMATI', '_JANTINA': '_JANTINA', '_TARIKH_KEMATIAN': '_TARIKH_KEMATIAN', '_LATITUDE': '_LATITUDE', '_LONGITUDE': '_LONGITUDE', });
lyr_TANAH1POLYGON_2.set('fieldAliases', {'id': 'id', 'LOT TANAH': 'LOT TANAH', '_NAMA_SIMATI': '_NAMA_SIMATI', '_JANTINA': '_JANTINA', '_TARIKH_KEMATIAN': '_TARIKH_KEMATIAN', '_LATITUDE': '_LATITUDE', '_LONGITUDE': '_LONGITUDE', });
lyr_TANAH2POLYGON_1.set('fieldImages', {'id': 'TextEdit', 'TANAH 2': 'TextEdit', 'NO_LOT': 'TextEdit', '_NAMA_SIMATI': '', '_JANTINA': '', '_TARIKH_KEMATIAN': '', '_LATITUDE': '', '_LONGITUDE': '', });
lyr_TANAH1POLYGON_2.set('fieldImages', {'id': 'TextEdit', 'LOT TANAH': 'TextEdit', '_NAMA_SIMATI': '', '_JANTINA': '', '_TARIKH_KEMATIAN': '', '_LATITUDE': '', '_LONGITUDE': '', });
lyr_TANAH2POLYGON_1.set('fieldLabels', {'id': 'no label', 'TANAH 2': 'inline label - visible with data', 'NO_LOT': 'inline label - visible with data', '_NAMA_SIMATI': 'inline label - visible with data', '_JANTINA': 'inline label - visible with data', '_TARIKH_KEMATIAN': 'inline label - visible with data', '_LATITUDE': 'inline label - visible with data', '_LONGITUDE': 'inline label - visible with data', });
lyr_TANAH1POLYGON_2.set('fieldLabels', {'id': 'no label', 'LOT TANAH': 'inline label - visible with data', 'EXCEL DATA SIMATI_NAMA_SIMATI': 'inline label - visible with data', 'EXCEL DATA SIMATI_JANTINA': 'inline label - visible with data', 'EXCEL DATA SIMATI_TARIKH_KEMATIAN': 'inline label - visible with data', 'EXCEL DATA SIMATI_LATITUDE': 'inline label - visible with data', 'EXCEL DATA SIMATI_LONGITUDE': 'inline label - visible with data', });
lyr_TANAH1POLYGON_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});
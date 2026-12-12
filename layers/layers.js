var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format__1 = new ol.format.GeoJSON();
var features__1 = format__1.readFeatures(json__1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__1.addFeatures(features__1);
var lyr__1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__1, 
                style: style__1,
                popuplayertitle: 'виды угодии',
                interactive: true,
    title: 'виды угодии<br />\
    <img src="styles/legend/_1_0.png" /> озимая пшеница <br />\
    <img src="styles/legend/_1_1.png" /> яровой ячмень<br />\
    <img src="styles/legend/_1_2.png" /> сафлор<br />\
    <img src="styles/legend/_1_3.png" /> люцерна<br />\
    <img src="styles/legend/_1_4.png" /> пар<br />\
    <img src="styles/legend/_1_5.png" /> <br />' });
var format__2 = new ol.format.GeoJSON();
var features__2 = format__2.readFeatures(json__2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__2.addFeatures(features__2);
var lyr__2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__2, 
                style: style__2,
                popuplayertitle: 'населенные пункты',
                interactive: true,
                title: '<img src="styles/legend/_2.png" /> населенные пункты'
            });
var format__3 = new ol.format.GeoJSON();
var features__3 = format__3.readFeatures(json__3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__3.addFeatures(features__3);
var lyr__3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__3, 
                style: style__3,
                popuplayertitle: 'реки',
                interactive: true,
                title: '<img src="styles/legend/_3.png" /> реки'
            });
var format__4 = new ol.format.GeoJSON();
var features__4 = format__4.readFeatures(json__4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__4.addFeatures(features__4);
var lyr__4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__4, 
                style: style__4,
                popuplayertitle: 'сельзох округа',
                interactive: true,
                title: '<img src="styles/legend/_4.png" /> сельзох округа'
            });
var format__5 = new ol.format.GeoJSON();
var features__5 = format__5.readFeatures(json__5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__5.addFeatures(features__5);
var lyr__5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__5, 
                style: style__5,
                popuplayertitle: 'граница района',
                interactive: true,
                title: '<img src="styles/legend/_5.png" /> граница района'
            });
var format__6 = new ol.format.GeoJSON();
var features__6 = format__6.readFeatures(json__6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__6.addFeatures(features__6);
var lyr__6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__6, 
                style: style__6,
                popuplayertitle: 'Границы РК',
                interactive: true,
                title: '<img src="styles/legend/_6.png" /> Границы РК'
            });

lyr_OSMStandard_0.setVisible(true);lyr__1.setVisible(true);lyr__2.setVisible(true);lyr__3.setVisible(true);lyr__4.setVisible(true);lyr__5.setVisible(true);lyr__6.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr__1,lyr__2,lyr__3,lyr__4,lyr__5,lyr__6];
lyr__1.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'cad_num': 'cad_num', 'rayon': 'rayon', 'crops': 'crops', 'admin': 'админ', 'Shape_Length': 'Shape_Length', 'Shape_Area': 'Shape_Area', 'угодья': 'угодья', 'сельхоз округа': 'сельхоз округа', 'район': 'район', });
lyr__2.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'name': 'name', 'Shape_Length': 'Shape_Length', 'Shape_Area': 'Shape_Area', });
lyr__3.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Id': 'Id', 'Shape_Length': 'Shape_Length', 'Shape_Area': 'Shape_Area', });
lyr__4.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'LEFT_FID': 'LEFT_FID', 'RIGHT_FID': 'RIGHT_FID', 'Shape_Length': 'Shape_Length', });
lyr__5.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'LEFT_FID': 'LEFT_FID', 'RIGHT_FID': 'RIGHT_FID', 'Shape_Length': 'Shape_Length', });
lyr__6.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'LEFT_FID': 'LEFT_FID', 'RIGHT_FID': 'RIGHT_FID', 'Shape_Length': 'Shape_Length', });
lyr__1.set('fieldImages', {'OBJECTID': 'TextEdit', 'cad_num': 'TextEdit', 'rayon': 'TextEdit', 'crops': 'Range', 'admin': 'Range', 'Shape_Length': 'TextEdit', 'Shape_Area': 'TextEdit', 'угодья': 'TextEdit', 'сельхоз округа': '', 'район': '', });
lyr__2.set('fieldImages', {'OBJECTID': 'TextEdit', 'name': 'TextEdit', 'Shape_Length': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr__3.set('fieldImages', {'OBJECTID': 'TextEdit', 'Id': 'Range', 'Shape_Length': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr__4.set('fieldImages', {'OBJECTID': 'TextEdit', 'LEFT_FID': 'Range', 'RIGHT_FID': 'Range', 'Shape_Length': 'TextEdit', });
lyr__5.set('fieldImages', {'OBJECTID': 'TextEdit', 'LEFT_FID': 'Range', 'RIGHT_FID': 'Range', 'Shape_Length': 'TextEdit', });
lyr__6.set('fieldImages', {'OBJECTID': 'TextEdit', 'LEFT_FID': 'Range', 'RIGHT_FID': 'Range', 'Shape_Length': 'TextEdit', });
lyr__1.set('fieldLabels', {'OBJECTID': 'hidden field', 'cad_num': 'header label - visible with data', 'rayon': 'hidden field', 'crops': 'hidden field', 'admin': 'hidden field', 'Shape_Length': 'hidden field', 'Shape_Area': 'hidden field', 'угодья': 'inline label - visible with data', 'сельхоз округа': 'inline label - visible with data', 'район': 'inline label - visible with data', });
lyr__2.set('fieldLabels', {'OBJECTID': 'hidden field', 'name': 'header label - visible with data', 'Shape_Length': 'hidden field', 'Shape_Area': 'hidden field', });
lyr__3.set('fieldLabels', {'OBJECTID': 'hidden field', 'Id': 'hidden field', 'Shape_Length': 'hidden field', 'Shape_Area': 'hidden field', });
lyr__4.set('fieldLabels', {'OBJECTID': 'hidden field', 'LEFT_FID': 'hidden field', 'RIGHT_FID': 'hidden field', 'Shape_Length': 'hidden field', });
lyr__5.set('fieldLabels', {'OBJECTID': 'hidden field', 'LEFT_FID': 'hidden field', 'RIGHT_FID': 'hidden field', 'Shape_Length': 'hidden field', });
lyr__6.set('fieldLabels', {'OBJECTID': 'hidden field', 'LEFT_FID': 'hidden field', 'RIGHT_FID': 'hidden field', 'Shape_Length': 'hidden field', });
lyr__6.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});
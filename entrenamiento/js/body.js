// ==========================================
// ARCHIVO: js/bodySvg.js
// ==========================================

// 1. TU CÓDIGO SVG ORIGINAL (EXACTO)
const BODY_SVG_CODE = `
<svg viewBox="0 0 1829 1609" fill="none" xmlns="http://www.w3.org/2000/svg">
<g id="cuerpo 1" clip-path="url(#clip0_2_11)">
<g id="Group">
<g id="CABEZA">
<path id="CABEZA 2" fill-rule="evenodd" clip-rule="evenodd" d="M1163.28 100.5C1159.18 33.7797 1160.48 0 1237.55 0C1314.62 0 1315.62 53.0846 1311.83 100.5C1308.04 147.915 1258.1 201 1237.55 201C1217.01 201 1167.37 167.22 1163.28 100.5Z" fill="white" stroke="black" stroke-width="4.58333" stroke-miterlimit="8"/>
<path id="CABEZA 1" fill-rule="evenodd" clip-rule="evenodd" d="M407.972 112C396 61 405.472 14.5 474.472 14.5C543.472 14.5 548.463 69 540.972 112C533.482 155 514.472 209 474.472 209.5C434.472 210 419.945 163 407.972 112Z" fill="white" stroke="black" stroke-width="4.58333" stroke-miterlimit="8"/>
</g>
<g id="DELTOIDES_LATERAL">
<path id="DELTOIDES_LATERAL 2" fill-rule="evenodd" clip-rule="evenodd" d="M289 335L257.82 340.354L226.64 370.696L225 429.595L231.56 476L253.34 406.59L264.5 374.662L289 335Z" fill="white" stroke="black" stroke-width="4.58333" stroke-miterlimit="8"/>
<path id="DELTOIDES_LATERAL 1" fill-rule="evenodd" clip-rule="evenodd" d="M629.5 311.5L654.34 350.157L676.44 390.995L691.17 435.5L702.5 388.666L693.25 348.968L664.73 322.205L629.5 311.5Z" fill="white" stroke="black" stroke-width="4.58333" stroke-miterlimit="8"/>
</g>
<g id="PECTORAL">
<path id="PECTORAL der" fill-rule="evenodd" clip-rule="evenodd" d="M371.84 374.92L311 418.128L325.41 488.989L399.06 508L461 482.075L457.8 373L371.84 374.92Z" fill="white" stroke="black" stroke-width="4.58333" stroke-miterlimit="8"/>
<path id="PECTORAL izq" fill-rule="evenodd" clip-rule="evenodd" d="M479 369C479.35 406.574 479.71 444.148 480.06 481.722L532.91 506L624.49 474.785L629 417.557L558.53 369H479Z" fill="white" stroke="black" stroke-width="4.58333" stroke-miterlimit="8"/>
</g>
<g id="ABDOMEN">
<path id="ABDOMEN 4" fill-rule="evenodd" clip-rule="evenodd" d="M336.28 506L323 551.024L342.92 623.384V666.8L391.04 707L387.72 551.024L401 520.472L336.28 506Z" fill="white" stroke="black" stroke-width="4.58333" stroke-miterlimit="8"/>
<path id="ABDOMEN 3" fill-rule="evenodd" clip-rule="evenodd" d="M462.32 502L420.43 519.755L402 560.108L403.68 669.867L402 766.714L432.16 857.104L460.65 891L464 708.606V579.477L462.32 502Z" fill="white" stroke="black" stroke-width="4.58333" stroke-miterlimit="8"/>
<path id="ABDOMEN 2" fill-rule="evenodd" clip-rule="evenodd" d="M481.67 504L480 581.244V713.202L483.33 887L515 856.424L525 814.584L540 769.525L538.33 660.097L536.67 555.496L521.67 520.092L481.67 504Z" fill="white" stroke="black" stroke-width="4.58333" stroke-miterlimit="8"/>
<path id="ABDOMEN 1" fill-rule="evenodd" clip-rule="evenodd" d="M540 522.048L551.38 557.355L549.75 661.669L553 705L596.88 666.484L601.75 599.08L618 550.935L606.62 506L540 522.048Z" fill="white" stroke="black" stroke-width="4.58333" stroke-miterlimit="8"/>
</g>
<g id="BICEPS">
<path id="BICEPS 4" fill-rule="evenodd" clip-rule="evenodd" d="M283.1 454L221.1 505.505L195 594.467L206.42 621L242.32 580.421L288 489.897L283.1 454Z" fill="white" stroke="black" stroke-width="4.58333" stroke-miterlimit="8"/>
<path id="BICEPS 3" fill-rule="evenodd" clip-rule="evenodd" d="M658.25 419.5L648.5 446.214L704.69 545.214L744.7 584.5L749.5 565.643L720.69 468.214C699.88 451.976 682.28 448.31 658.25 419.5Z" fill="white" stroke="black" stroke-width="4.58333" stroke-miterlimit="8"/>
<path id="BICEPS 2" fill-rule="evenodd" clip-rule="evenodd" d="M292.41 499L229 621.047L246.44 632L294 538.118L292.41 499Z" fill="white" stroke="black" stroke-width="4.58333" stroke-miterlimit="8"/>
<path id="BICEPS 1" fill-rule="evenodd" clip-rule="evenodd" d="M649.6 466L648 501.974L697.74 588H717L715.4 569.231L697.74 544.205L649.6 466Z" fill="white" stroke="black" stroke-width="4.58333" stroke-miterlimit="8"/>
</g>
<g id="CUADRICEPS">
<path id="CUADRICEPS 6" fill-rule="evenodd" clip-rule="evenodd" d="M333.11 788L315.22 839.429L305 924.29L312.67 991.14L328 1091.43L353.56 1130L374 1047.71V898.57L353.56 826.572L333.11 788Z" fill="white" stroke="black" stroke-width="4.58333" stroke-miterlimit="8"/>
<path id="CUADRICEPS 5" fill-rule="evenodd" clip-rule="evenodd" d="M602.24 795L582.4 838.752L574.96 879.93L570 921.11V1060.09L587.36 1127L612.16 1090.97L632 921.11L627.04 841.326L602.24 795Z" fill="white" stroke="black" stroke-width="4.58333" stroke-miterlimit="8"/>
<path id="CUADRICEPS 4" fill-rule="evenodd" clip-rule="evenodd" d="M290.05 939L285 1047V1124.14L290.05 1191L338 1137L312.76 1093.29L290.05 939Z" fill="white" stroke="black" stroke-width="4.58333" stroke-miterlimit="8"/>
<path id="CUADRICEPS 3" fill-rule="evenodd" clip-rule="evenodd" d="M386.56 942V1060.02L361 1147.25V1170.34L373.78 1196H396.78L422.33 1103.64L430 1062.59L407 977.92L386.56 942Z" fill="white" stroke="black" stroke-width="4.58333" stroke-miterlimit="8"/>
<path id="CUADRICEPS 2" fill-rule="evenodd" clip-rule="evenodd" d="M554.62 944L514 1057.27L544.46 1193.7L572.38 1204L580 1142.22L557.15 1070.14L554.62 944Z" fill="white" stroke="black" stroke-width="4.58333" stroke-miterlimit="8"/>
<path id="CUADRICEPS 1" fill-rule="evenodd" clip-rule="evenodd" d="M639.73 932L629.55 1093.74L599 1129.68L644.82 1199L655 1147.65V1021.86L639.73 932Z" fill="white" stroke="black" stroke-width="4.58333" stroke-miterlimit="8"/>
</g>
<g id="TRAPECIO">
<path id="TRAPECIO 4" fill-rule="evenodd" clip-rule="evenodd" d="M423.79 218L397.74 272.52L354.32 317.64L305.68 330.8L297 406L369.95 359L458.53 355.24L462 304.48L423.79 218Z" fill="white" stroke="black" stroke-width="4.58333" stroke-miterlimit="8"/>
<path id="TRAPECIO 3" fill-rule="evenodd" clip-rule="evenodd" d="M516.55 214L471.72 298.703L470 353.289L566.54 357.054L629 397C629.18 377.829 621.33 346.945 621.52 327.774L567.89 304.14L537.23 272.351L516.55 214Z" fill="white" stroke="black" stroke-width="4.58333" stroke-miterlimit="8"/>
<path id="TRAPECIO 2" fill-rule="evenodd" clip-rule="evenodd" d="M1195.74 210L1189.1 254.132L1155.9 303.534L1089.5 336.469L1124.09 365.511L1146.84 474.795L1224.5 573L1219.28 349.643L1222.3 214.611L1195.74 210Z" fill="white" stroke="black" stroke-width="4.58333" stroke-miterlimit="8"/>
<path id="TRAPECIO 1" fill-rule="evenodd" clip-rule="evenodd" d="M1239 215.456L1241.99 358.523L1239 579.478L1316.47 479.224L1338.26 371.055L1377 336.757L1345.53 323.566L1306.79 302.459L1268.69 265.284L1264.06 213.478L1239 215.456Z" fill="white" stroke="black" stroke-width="4.58333" stroke-miterlimit="8"/>
</g>
<g id="DELTOIDES_POSTERIOR">
<path id="DELTOIDES_POSTERIOR 2" fill-rule="evenodd" clip-rule="evenodd" d="M1083.19 331.574L1037.47 352.589L1001.36 395.117L1010.44 465.195L1055.73 432.057L1074.94 411.966L1083.19 331.574Z" fill="white" stroke="black" stroke-width="4.58333" stroke-miterlimit="8"/>
<path id="DELTOIDES_POSTERIOR 1" fill-rule="evenodd" clip-rule="evenodd" d="M1376 332.5L1387.22 398.282L1402.92 427.518L1452.27 466.5V398.282L1427.59 354.427L1376 332.5Z" fill="white" stroke="black" stroke-width="4.58333" stroke-miterlimit="8"/>
</g>
<g id="TRICEPS">
<path id="TRICEPS 4" fill-rule="evenodd" clip-rule="evenodd" d="M997.306 429.512L949.505 489.676L954.152 538.518L958.799 587.36L982.76 623.053L983.238 565.507L994.713 520.593L1006.64 468.561L997.306 429.512Z" fill="white" stroke="black" stroke-width="4.58333" stroke-miterlimit="8"/>
<path id="TRICEPS 3" fill-rule="evenodd" clip-rule="evenodd" d="M1055.89 435.5L1006.49 493.989L1007.42 570.893L1007.99 618.5L1035.97 571.251L1056.61 494.617L1055.89 435.5Z" fill="white" stroke="black" stroke-width="4.58333" stroke-miterlimit="8"/>
<path id="TRICEPS 2" fill-rule="evenodd" clip-rule="evenodd" d="M1406.57 447.5L1396 483.954L1438.29 531.799L1467.36 636.603L1485.86 668.5L1507 606.985L1472.64 481.675L1406.57 447.5Z" fill="white" stroke="black" stroke-width="4.58333" stroke-miterlimit="8"/>
<path id="TRICEPS 1" fill-rule="evenodd" clip-rule="evenodd" d="M1394.63 506.5L1392 570.44L1426.19 620.679L1463 659.5L1434.07 547.605L1394.63 506.5Z" fill="white" stroke="black" stroke-width="4.58333" stroke-miterlimit="8"/>
</g>
<g id="ESPALDA">
<path id="ESPALDA 4" fill-rule="evenodd" clip-rule="evenodd" d="M1220.52 617L1122 648.733V687.267L1225 821L1211.57 687.267L1220.52 617Z" fill="white" stroke="black" stroke-width="4.58333" stroke-miterlimit="8"/>
<path id="ESPALDA 3" fill-rule="evenodd" clip-rule="evenodd" d="M1252.35 612L1256.8 698.326L1239 821L1343.55 686.967L1348 643.804L1252.35 612Z" fill="white" stroke="black" stroke-width="4.58333" stroke-miterlimit="8"/>
<path id="ESPALDA 2" fill-rule="evenodd" clip-rule="evenodd" d="M1090.19 368L1074.5 444.932L1076.74 490.187L1114.85 635L1213.5 603.322V571.644L1132.79 476.61L1110.37 383.839L1090.19 368Z" fill="white" stroke="black" stroke-width="4.58333" stroke-miterlimit="8"/>
<path id="ESPALDA 1" fill-rule="evenodd" clip-rule="evenodd" d="M1370.34 370L1350.17 388.138L1329.99 483.362L1251.52 569.517V601.259L1347.92 633L1386.04 510.569L1390.52 444.819L1381.55 408.543L1370.34 370Z" fill="white" stroke="black" stroke-width="4.58333" stroke-miterlimit="8"/>
</g>
<g id="ANTEBRAZO">
<path id="ANTEBRAZO 8" fill-rule="evenodd" clip-rule="evenodd" d="M179.25 607L142.04 644.475L110.15 750.384L57 840L97.75 818.818L220 637.958L191.65 642.846L179.25 607Z" fill="white" stroke="black" stroke-width="4.58333" stroke-miterlimit="8"/>
<path id="ANTEBRAZO 7" fill-rule="evenodd" clip-rule="evenodd" d="M235.72 636L109 822.544L112.52 851L170.6 767.213L214.6 718.206L241 664.456L235.72 636Z" fill="white" stroke="black" stroke-width="4.58333" stroke-miterlimit="8"/>
<path id="ANTEBRAZO 6" fill-rule="evenodd" clip-rule="evenodd" d="M713.12 588L701 619.704L721.78 665.674L766.8 713.23L825.68 802L843 787.734L713.12 588Z" fill="white" stroke="black" stroke-width="4.58333" stroke-miterlimit="8"/>
<path id="ANTEBRAZO 5" fill-rule="evenodd" clip-rule="evenodd" d="M754.31 561L742.21 594.262L718 584.759L842.5 781.161L884 797L826.94 709.886L797.54 611.685L754.31 561Z" fill="white" stroke="black" stroke-width="4.58333" stroke-miterlimit="8"/>
<path id="ANTEBRAZO 4" fill-rule="evenodd" clip-rule="evenodd" d="M943.925 574.396L934.995 637.875L951.801 716.48L916.437 822.426L934.995 811.5L948.68 804.291L974.787 664.026L978.191 623.001L943.925 574.396Z" fill="white" stroke="black" stroke-width="4.58333" stroke-miterlimit="8"/>
<path id="ANTEBRAZO 3" fill-rule="evenodd" clip-rule="evenodd" d="M996.394 579L988.452 630.451L948.116 803.908L966.679 828.022L970.584 779.746L991.349 702.198L1012.11 624.651L996.394 579Z" fill="white" stroke="black" stroke-width="4.58333" stroke-miterlimit="8"/>
<path id="ANTEBRAZO 2" fill-rule="evenodd" clip-rule="evenodd" d="M1508.98 627L1492 677.961L1516.25 720.059L1576.89 824.196L1606 853V821.98L1555.06 753.294L1540.51 675.745L1508.98 627Z" fill="white" stroke="black" stroke-width="4.58333" stroke-miterlimit="8"/>
<path id="ANTEBRAZO 1" fill-rule="evenodd" clip-rule="evenodd" d="M1440 649L1444.82 684.537L1553.35 860L1563 826.684L1476.18 677.874L1440 649Z" fill="white" stroke="black" stroke-width="4.58333" stroke-miterlimit="8"/>
</g>
<g id="GLUTEO">
<path id="GLUTEO 2" fill-rule="evenodd" clip-rule="evenodd" d="M1198.06 812L1096 881.07V947.84L1107.09 1010L1220.25 973.16L1238 927.116L1198.06 812Z" fill="white" stroke="black" stroke-width="4.58333" stroke-miterlimit="8"/>
<path id="GLUTEO 1" fill-rule="evenodd" clip-rule="evenodd" d="M1280.03 812L1249 927.517L1260.08 971.41L1373.13 1013L1382 962.17L1379.78 876.69L1280.03 812Z" fill="white" stroke="black" stroke-width="4.58333" stroke-miterlimit="8"/>
</g>
<g id="ADUCTORES">
<path id="ADUCTORES 4" fill-rule="evenodd" clip-rule="evenodd" d="M392.25 767L354 787.604L382.05 851.991L394.8 893.198V929.25L405 947.28L412.65 960.16L435.6 1040L456 913.8L422.85 880.321L407.55 828.812L392.25 767Z" fill="white" stroke="black" stroke-width="4.58333" stroke-miterlimit="8"/>
<path id="ADUCTORES 3" fill-rule="evenodd" clip-rule="evenodd" d="M548.79 775L526.18 872.66L491 913.78L506.08 1032L551.31 913.78L553.82 885.51L566.38 831.54L589 790.42L548.79 775Z" fill="white" stroke="black" stroke-width="4.58333" stroke-miterlimit="8"/>
<path id="ADUCTORES 2" fill-rule="evenodd" clip-rule="evenodd" d="M1168 1013.72L1202.16 1157L1224.12 1090.13L1229 1044.76V997H1194.84L1168 1013.72Z" fill="white" stroke="black" stroke-width="4.58333" stroke-miterlimit="8"/>
<path id="ADUCTORES 1" fill-rule="evenodd" clip-rule="evenodd" d="M1251 992L1285.16 999.18L1312 1018.34L1280.28 1162L1251 1097.35V1042.28V992Z" fill="white" stroke="black" stroke-width="4.58333" stroke-miterlimit="8"/>
</g>
<g id="ISQUIOSURALES">
<path id="ISQUIOSURALES 4" fill-rule="evenodd" clip-rule="evenodd" d="M1080.07 987L1098.2 1047.97L1139 1019.83L1127.67 1087.83L1125.4 1195.69L1089.13 1259L1084.6 1169.9L1073.27 1127.69L1071 1052.66L1080.07 987Z" fill="white" stroke="black" stroke-width="4.58333" stroke-miterlimit="8"/>
<path id="ISQUIOSURALES 3" fill-rule="evenodd" clip-rule="evenodd" d="M1323.76 1020L1285 1169.83L1307.8 1322L1342 1226.02L1335.16 1090.23L1323.76 1020Z" fill="white" stroke="black" stroke-width="4.58333" stroke-miterlimit="8"/>
<path id="ISQUIOSURALES 2" fill-rule="evenodd" clip-rule="evenodd" d="M1159.25 1015L1141.25 1087.72L1139 1214.4L1166 1327L1193 1162.79L1159.25 1015Z" fill="white" stroke="black" stroke-width="4.58333" stroke-miterlimit="8"/>
<path id="ISQUIOSURALES 1" fill-rule="evenodd" clip-rule="evenodd" d="M1335 1015.71L1355.25 1095.25L1357.5 1195.84L1391.25 1259V1179.46L1404.75 1132.68L1407 1057.82L1395.75 997L1384.5 1036.77L1335 1015.71Z" fill="white" stroke="black" stroke-width="4.58333" stroke-miterlimit="8"/>
</g>
<g id="RODILLA">
<path id="RODILLA 4" fill-rule="evenodd" clip-rule="evenodd" d="M342.17 1152L314.86 1179.18L295 1203.88V1240.94L312.38 1278L357.07 1275.53L367 1236L359.55 1203.88L349.62 1169.29L342.17 1152Z" fill="white" stroke="black" stroke-width="4.58333" stroke-miterlimit="8"/>
<path id="RODILLA 3" fill-rule="evenodd" clip-rule="evenodd" d="M590.4 1152L567 1228.59L582.6 1275.53L619 1278L645 1240.94L634.6 1211.29L590.4 1152Z" fill="white" stroke="black" stroke-width="4.58333" stroke-miterlimit="8"/>
<path id="RODILLA 2" fill-rule="evenodd" clip-rule="evenodd" d="M1356.86 1231L1337.81 1290.73L1334 1309.93L1360.67 1327L1374 1267.27L1356.86 1231Z" fill="white" stroke="black" stroke-width="4.58333" stroke-miterlimit="8"/>
<path id="RODILLA 1" fill-rule="evenodd" clip-rule="evenodd" d="M1128.43 1231L1101 1270.69L1119.29 1317L1149 1299.36L1128.43 1231Z" fill="white" stroke="black" stroke-width="4.58333" stroke-miterlimit="8"/>
</g>
<g id="GEMELOS">
<path id="GEMELOS 8" fill-rule="evenodd" clip-rule="evenodd" d="M280.04 1254L255.67 1309.35L236.71 1357.15L247.54 1510.62L234 1571L271.92 1560.94L288.17 1440.17L296.29 1337.02L299 1296.77L280.04 1254Z" fill="white" stroke="black" stroke-width="4.58333" stroke-miterlimit="8"/>
<path id="GEMELOS 7" fill-rule="evenodd" clip-rule="evenodd" d="M312.24 1286.51V1334.27L306.79 1371.96L301.34 1414.69L295.9 1454.9L293.17 1507.68L285 1568L323.14 1505.17L331.31 1464.96L353.1 1422.23L355.83 1389.56L364 1346.83V1316.67L358.55 1284L312.24 1286.51Z" fill="white" stroke="black" stroke-width="4.58333" stroke-miterlimit="8"/>
<path id="GEMELOS 6" fill-rule="evenodd" clip-rule="evenodd" d="M650.32 1249L634 1306.77L658.48 1570.49L702 1573L688.4 1507.7L702 1359.51L674.8 1309.28L650.32 1249Z" fill="white" stroke="black" stroke-width="4.58333" stroke-miterlimit="8"/>
<path id="GEMELOS 5" fill-rule="evenodd" clip-rule="evenodd" d="M579.23 1287L574 1317.16V1339.78L589.69 1427.74L642 1571L626.31 1292.03L579.23 1287Z" fill="white" stroke="black" stroke-width="4.58333" stroke-miterlimit="8"/>
<path id="GEMELOS 4" fill-rule="evenodd" clip-rule="evenodd" d="M1079.62 1279.5L1077.21 1322.34L1050.66 1412.52L1041 1507.21L1060.31 1527.5L1082.03 1511.72L1084.45 1421.54L1103.76 1353.9L1111 1335.86L1079.62 1279.5Z" fill="white" stroke="black" stroke-width="4.58333" stroke-miterlimit="8"/>
<path id="GEMELOS 3" fill-rule="evenodd" clip-rule="evenodd" d="M1147.31 1317.5L1122.83 1335.57L1113.03 1367.2L1100.79 1428.19L1091 1509.51L1122.83 1570.5L1159.55 1495.96L1162 1337.83L1147.31 1317.5Z" fill="white" stroke="black" stroke-width="4.58333" stroke-miterlimit="8"/>
<path id="GEMELOS 2" fill-rule="evenodd" clip-rule="evenodd" d="M1315 1330L1356.37 1350.36L1373.4 1420.49L1388 1501.92L1351.5 1563L1315 1492.87V1330Z" fill="white" stroke="black" stroke-width="4.58333" stroke-miterlimit="8"/>
<path id="GEMELOS 1" fill-rule="evenodd" clip-rule="evenodd" d="M1390.08 1285L1373 1334.84L1387.64 1416.4L1402.28 1507.02L1416.92 1541L1434 1513.81L1429.12 1409.6L1399.84 1334.84L1390.08 1285Z" fill="white" stroke="black" stroke-width="4.58333" stroke-miterlimit="8"/>
</g>
<g id="DELTOIDES_ANTERIOR">
<path id="DELTOIDES_ANTERIOR 2" fill-rule="evenodd" clip-rule="evenodd" d="M286 354L264.53 395.349L235 481L275.26 445.558L283.32 404.209L286 354Z" fill="white" stroke="black" stroke-width="4.58333" stroke-miterlimit="8"/>
<path id="DELTOIDES_ANTERIOR 1" fill-rule="evenodd" clip-rule="evenodd" d="M629.5 323.5L684.5 423.5L653.21 423.108L638.01 398.8L629.5 323.5Z" fill="white" stroke="black" stroke-width="4.58333" stroke-miterlimit="8"/>
</g>
</g>
</g>
<defs>
<clipPath id="clip0_2_11">
<rect width="1829" height="1609" fill="white"/>
</clipPath>
</defs>
</svg>
`;

// 2. FUNCIÓN PARA DIBUJAR EL MUÑECO
function renderBodyMap(containerId) {
    const container = document.getElementById(containerId);
    if (container) {
        // Add Glass Card styling class automatically
        container.classList.add('muscle-map-card');

        container.innerHTML = BODY_SVG_CODE;
    } else {
        console.warn("Contenedor del muñeco no encontrado: " + containerId);
    }
}

// FULL SCREEN MODAL LOGIC
window.openMuscleMapModal = function () {
    const modal = document.getElementById('muscleMapModal');
    const modalContent = document.getElementById('muscleMapModalContent');
    const sourceSvg = document.querySelector('#human-body-container svg');

    if (modal && modalContent && sourceSvg) {
        modalContent.innerHTML = ''; // Clear previous
        // Clone the SVG so we don't break the original reference on the page
        const clonedSvg = sourceSvg.cloneNode(true);
        // Ensure interactive clicks still work on the clone (events aren't cloned by default, 
        // but 'onclick' attributes in HTML are. However, we used properties. 
        // We need to re-attach listeners or rely on delegation. 
        // Simple fix: Recalculate colors for the clone or let the user click the main map.
        // For visualization only, a clone is fine. If we want tooltips, we might need to re-run 'actualizarGraficoCuerpo' targeting the modal.

        // Better approach for visuals: Just show it.
        modalContent.appendChild(clonedSvg);

        // Re-apply interactions to the clone? 
        // Actually, 'actualizarGraficoCuerpo' targets #human-body-container. 
        // Let's make a helper that can target any container to support the modal too.
        // For now, let's just show the visual clone. Tooltips might not work in modal initially unless we refactor.
        // The user just wants to SEE it big.

        modal.classList.add('open');
    }
};

window.closeMuscleMapModal = function () {
    const modal = document.getElementById('muscleMapModal');
    if (modal) modal.classList.remove('open');
};

// 3. FUNCIÓN PARA PINTAR LOS MÚSCULOS
// REWRITTEN LOGIC: Transparency + Progressive Neon Glow for differentiation
function actualizarGraficoCuerpo() {
    const svgContainer = document.querySelector('#human-body-container svg');
    if (!svgContainer) return;

    // A. RESETEAR: Poner todo en estado base (Glass / Dark Grey)
    const allGroups = svgContainer.querySelectorAll('g');
    allGroups.forEach(group => {
        // Ignoramos 'cuerpo 1' y 'Group'
        if (group.id && group.id !== 'cuerpo 1' && group.id !== 'Group') {
            const paths = group.querySelectorAll('path');
            paths.forEach(p => {
                // ESTILO BASE (Inactivo)
                p.style.fill = '#27272a';       // Zinc 800 - Dark Grey
                p.style.stroke = 'rgba(255, 255, 255, 0.15)'; // Subtle outline
                p.style.strokeWidth = '2px';
                p.style.opacity = '1';          // Full opacity for the dark fill
                p.style.filter = 'none';        // No glow
                p.style.transition = 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
                p.style.fillOpacity = '1';      // Ensure reset
                p.style.transform = 'none';
                p.style.cursor = 'default';
                p.onclick = null; // Clear Listeners theoretically
            });
        }
    });

    // Validar que existan datos cargados
    if (typeof gestorRutinaState === 'undefined' || !gestorRutinaState.planImportado) return;

    // B. CALCULAR VOLUMEN SEMANAL ACUMULADO POR GRUPO MUSCULAR
    const volumeMap = {}; // { 'PECTORAL': 5, 'ESPALDA': 12, ... }
    const semanaActualIndex = gestorRutinaState.semanaActualPlan;
    const semanaData = gestorRutinaState.planImportado.semanas[semanaActualIndex];

    if (!semanaData || !semanaData.dias) return;

    // Recorrer todos los días de la semana actual
    Object.keys(semanaData.dias).forEach(nombreDia => {
        const dia = semanaData.dias[nombreDia];
        if (dia && dia.ejercicios) {
            dia.ejercicios.forEach((ej, index) => {
                // Generar ID único de la serie para verificar completitud
                const grupoId = ej.grupoId || (ej.ejercicioId || (ej.ejercicioNombre ? ej.ejercicioNombre.replace(/\s/g, '') : null));
                if (!grupoId) return;

                const serieNum = ej.serieNumero || index;
                const ejercicioKey = `s${semanaActualIndex}_d${nombreDia}_ej${grupoId}_ser${serieNum}`;
                const progreso = gestorRutinaState.progresoEjerciciosPlan[ejercicioKey];

                // Si la serie está completada
                if (progreso && progreso.completado) {
                    let muscleName = ej.musculo;
                    if (muscleName) {
                        // Normalizar nombre del músculo para coincidir con ID del SVG
                        const figmaID = muscleName.toUpperCase().replace(/\s/g, '_');

                        if (!volumeMap[figmaID]) {
                            volumeMap[figmaID] = 0;
                        }
                        volumeMap[figmaID]++;
                    }
                }
            });
        }
    });

    // C. ACTUALIZAR COLORES (TRANSPARENCY + NEON GLOW)
    // - Low sets (1-3): High transparency (0.25 opacity), Darker, No Glow
    // - Mid sets (4-10): Visible opacity (0.7+), Light Glow
    // - High sets (11+): Solid opacity, White-Hot, Strong Neon Glow

    Object.keys(volumeMap).forEach(figmaID => {
        const setsCount = volumeMap[figmaID];
        if (setsCount > 0) {
            const muscleGroup = svgContainer.querySelector(`#${figmaID}`);
            if (muscleGroup) {
                // INTENSIDAD: Escala 0 a 1, máximo en 18 series.
                let intensity = setsCount / 18;
                if (intensity > 1) intensity = 1;

                const hue = 255; // Blurple Base

                // 1. FILL OPACITY
                // Starts very transparent (0.25) -> Becomes fully solid (1.0) at ~12 sets
                let fillOpacity = 0.25 + (intensity * 1.0);
                if (fillOpacity > 1) fillOpacity = 1;

                // 2. LIGHTNESS
                // Starts Dark (40%) -> Ends Bright/White (90%)
                const lightness = 40 + (intensity * 50);

                // 3. SATURATION
                // 70% -> 100%
                const saturation = 70 + (intensity * 30);

                const mainColor = `hsl(${hue}, ${saturation}%, ${lightness}%)`;

                // 4. GLOW (BLOOM)
                let filterString = 'none';

                // Glow only starts effectively after 3-4 sets (intensity > 0.2)
                if (intensity > 0.2) {
                    const glowAlpha = (intensity - 0.2) * 1.25; // Normalize

                    if (glowAlpha > 0) {
                        const innerGlowColor = `hsla(${hue}, 100%, 80%, 0.9)`;
                        const outerGlowColor = `hsla(${hue}, 100%, 65%, ${Math.min(glowAlpha, 0.9)})`;

                        // Radius 
                        const rad1 = 2 + (intensity * 6);
                        const rad2 = 5 + (intensity * 18);

                        filterString = `drop-shadow(0 0 ${rad1}px ${innerGlowColor}) drop-shadow(0 0 ${rad2}px ${outerGlowColor})`;

                        // Third massive layer for high intensity
                        if (intensity > 0.65) {
                            const rad3 = 10 + (intensity * 40);
                            filterString += ` drop-shadow(0 0 ${rad3}px ${outerGlowColor})`;
                        }
                    }
                }

                // Stroke
                const strokeColor = intensity > 0.75 ? '#ffffff' : `hsla(${hue}, 80%, 75%, ${fillOpacity})`;
                const strokeWidth = intensity > 0.5 ? '1px' : '0.5px';

                const paths = muscleGroup.querySelectorAll('path');
                paths.forEach(p => {
                    p.style.fill = mainColor;
                    p.style.fillOpacity = fillOpacity;
                    p.style.stroke = strokeColor;
                    p.style.strokeWidth = strokeWidth;
                    p.style.filter = filterString;

                    p.style.transform = 'translateZ(0)';
                    p.style.cursor = 'pointer';
                    p.style.opacity = '1';
                });

                // INTERACTIVIDAD
                muscleGroup.onclick = (e) => {
                    e.stopPropagation();
                    const readableName = figmaID.replace(/_/g, ' ').toLowerCase().replace(/\b\w/g, l => l.toUpperCase());
                    showBodyPartTooltip(e.clientX, e.clientY, `${readableName}: ${setsCount} series`);
                };
            }
        }
    });
}

// 4. HELPER: MOSTRAR TOOLTIP
function showBodyPartTooltip(x, y, text) {
    let tooltip = document.getElementById('body-part-tooltip');

    // Crear el tooltip si no existe
    if (!tooltip) {
        tooltip = document.createElement('div');
        tooltip.id = 'body-part-tooltip';
        tooltip.style.position = 'fixed'; // Fixed para posicionar respecto al viewport sin líos de scroll relativo
        tooltip.style.backgroundColor = 'rgba(0, 0, 0, 0.9)';
        tooltip.style.color = 'white';
        tooltip.style.padding = '8px 12px';
        tooltip.style.borderRadius = '6px';
        tooltip.style.fontSize = '12px';
        tooltip.style.fontWeight = 'bold';
        tooltip.style.pointerEvents = 'none'; // Para no interferir con otros clicks
        tooltip.style.zIndex = '9999';
        tooltip.style.boxShadow = '0 4px 6px rgba(0,0,0,0.3)';
        tooltip.style.border = '1px solid rgba(255,255,255,0.1)';
        tooltip.style.transition = 'opacity 0.2s';
        document.body.appendChild(tooltip);
    }

    // Actualizar contenido y posición
    tooltip.textContent = text;
    tooltip.style.opacity = '1';

    // Ajustar posición (centrado arriba del click)
    // Se usa un pequeño offset para no tapar el dedo/cursor
    const offsetY = 40;
    tooltip.style.left = `${x}px`;
    tooltip.style.top = `${y - offsetY}px`;
    tooltip.style.transform = 'translateX(-50%)'; // Centrar horizontalmente

    // Ocultar automáticamente después de 2 segundos
    if (tooltip.timeoutId) clearTimeout(tooltip.timeoutId);
    tooltip.timeoutId = setTimeout(() => {
        tooltip.style.opacity = '0';
    }, 2000);
}

// Auto-iniciar si el contenedor existe
document.addEventListener('DOMContentLoaded', () => {
    // Si la función principal renderBodyMap está siendo llamada desde el script principal, esto podría ser redundante,
    // pero lo dejamos por seguridad si se carga independientemente.
    const container = document.getElementById('human-body-container');
    if (container && container.innerHTML.trim() === '') {
        renderBodyMap('human-body-container');
    }
});
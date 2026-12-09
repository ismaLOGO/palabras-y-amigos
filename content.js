/* Pictogramas ARASAAC (Sergio Palao, Gobierno de Aragón, CC BY-NC-SA). palabra -> [id, categoría Fitzgerald: p personas, n nombres, v verbos, d descriptivos, s social, m miscelánea] */
const LEX={"quiénes":[9853,"p"],"siguiente":[27331, "d", "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAALQAAAC0CAMAAAAKE/YAAAAAwFBMVEUAAADtICQAAAAAAAAAAAAAAAAAAAAAAAAAAAAtBQauFxlOCgvmHiJsDQ+NEhTIGh7ZHSB5EBEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAANIB4wAAAAQHRSTlMA//0uUIzQsHD///////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA0v15GAAABEZJREFUeNrtmtu2qyAMRWshAbVe9v//7KlbbK1yC9J9XtZ87Bg1i5BwCbndAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMB/R2lLxrAxhrRS3zamLNFiiqwutqWJ7x8Y+p7uozE2VhV85O6D7XcUe40ZLfuKuQep7u6IMYGPVETyQlVvJ4xxprftPrKWpFBKLwm5+7mes3eB0fbDOHZdN45D3+5mVjRyPqSC2s2jre3mdujm5s3cjW2+sxXHskBZFow/Hc2brr57NCe6IdNFOjm6LXjMdc32JbnxM/U5LtIZQ9um1NTSPD6aIF2bVK3y8sxWUe0c1E5NjLlPuFHlitEV4tp9o380CX7iqjnbgeryGuISfmjSjKsxFVky8yZdxT6Ug8nWvKnm8HwZ0ezytSRMx8bKEIxGlvnOXgmQdaLaOU9z8+gD2lYRWjrBUWmJzbtrcplafxSwdBVTSVdTaItSgoDeh7X2OlqUWJRyNYXGRKLgeAeI8TlauPBywtUU2qjWjbCR0HmcqktWMJuIKAoEkBU7enM1nb9PRWtAKt3uRvlS+KeRMZ6XWBYuHTvrNn3At56xTkLRc3uUqMp2ikR8vG8lH87Wkn3lsMOQIDpj8eHG+ryQHWH/vZKk690uFc3RJwW7G29Brfie4O1slm0srw3mGA2m8PRDLs7UPQO7Fz2LRT/ag0guFG2dGM4R7Zz9O8BWHNJN0x8ysfTEptfkyHL0ZrIwD10m6quLx0u0zhW9JNIquikUbSuJNgLR5P4zFIge64rODQ9+hcd/F03b2TrDzbcL4fFzWJevilac6eZbvZi+vOQlC627Dbjakndpc7GuPHnC+Cu2vz88rm8upuiQl/of+cu1XHLI2455x2kuKBjFL1zkr2Ya+b3ldWDiY0JxWR6y9BJgyzJxPDm2rF6UuO+QvyqhCm5bT06XgHXKqOhkqqOijQr8rSuJjk+/FsWHTfwpVEKgkvgYPPcULrgGpMoOZFTkQixz9ewLNZK7Oll2UNGVspc7msVFLrGjU8PtpHetszySLiB0oULN0q289+8ISlhw1ldeMLSwAjmG4sCKVKznuuKiuhGV87qwQ40krPnao4u7NuSF9Vqd9m8Iktcfc/V5S+erdppt9EM2MzbKg2N3MOlyNZvEqyZlar7Wi+BO26m4dm+2nBx+XM72PHy1f8Kp7mNHp8eQoYiSL+jbxapCz4f7Uht+HN+exhPGbLwR53UXrNKnYmKdE0/J/T1Qlg9k41MWHdeYXZdKhcaJvYue3p4Ouqd3l0rGIrW7WC99ZmoTvO8HqtbFpN+1h37opvmxME/d0EuN2UOLHHOo1FyBz+62dqHQGFXo38reHE0tY8oGakamsuSobLmxU9fmN/s27Vk3FxpTlsxvQD/DemmRvX2RJdNd8lQx9vV+3r0p9YfWAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP6Of7rTK4gwMgBLAAAAAElFTkSuQmCC"],"otra_vez":[37162, "d", "data:image/png;base64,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"],"repetir":[11752, "v", "data:image/png;base64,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"],"terminar":[5358,"v"],"mirar":[2474,"v"],"construye":[2713,"v"],"construir":[2713,"v"],"abajo":[5355,"d"],"abierto":[4549,"d"],"abraza":[6023,"v"],"abrigo":[2242,"n"],"abrir":[24825,"v"],"abuela":[2243,"p"],"abuelo":[2244,"p"],"abuelos":[6876,"p"],"acerca":[5359,"v"],"aclarar":[21345,"v"],"adiós":[5896,"s"],"adulto":[6886,"p"],"adultos":[6886,"p"],"agua":[2248,"n"],"agujero":[6036,"n"],"ahora":[13026,"d"],"al_lado":[5367,"d"],"alguien":[37779,"p"],"algunos":[5374,"d"],"altavoz":[8336,"n"],"alto":[4557,"d"],"amable":[33994,"d"],"amarilla":[2648,"d"],"amarillo":[2648,"d"],"amiga":[8486,"p"],"amigo":[8487,"p"],"andar":[3251,"v"],"antes":[13028,"d"],"apagar":[5907,"v"],"aparcar":[5379,"v"],"arena":[4565,"n"],"arriba":[5388,"d"],"asco":[30964,"n"],"aseo":[6912,"n"],"asustado":[2261,"d"],"autobús":[2262,"n"],"avergonzado":[6922,"d"],"avisar":[9692,"v"],"aviso":[9692,"v"],"avión":[2264,"n"],"ayer":[6926,"d"],"ayuda":[12252,"n"],"ayudan":[4570,"v"],"ayudar":[4570,"v"],"ayudas":[4570,"v"],"ayudo":[4570,"v"],"azul":[3355,"d"],"baila":[2652,"v"],"bajo":[4571,"d"],"bandeja":[2656,"n"],"barco":[2273,"n"],"barrer":[2658,"v"],"bañador":[2270,"n"],"bañarse":[2271,"v"],"baño":[6929,"n"],"bebe":[2276,"v"],"beber":[2276,"v"],"bebo":[2276,"v"],"bebé":[2275,"p"],"bicicleta":[2277,"n"],"bien":[5397,"d"],"bocadillo":[2281,"n"],"bombero":[2664,"p"],"bombilla":[2285,"n"],"buenas_noches":[6942,"s"],"buenos_días":[6944,"s"],"bufanda":[2290,"n"],"busca":[6946,"v"],"caballo":[2294,"n"],"cabeza":[2673,"n"],"cada":[40034,"d"],"cae":[4582,"v"],"caja":[5935,"n"],"calcetines":[2298,"n"],"caliente":[4583,"d"],"callar":[5936,"v"],"calle":[2299,"n"],"calor":[35561,"n"],"calzoncillos":[2303,"n"],"cama":[2304,"n"],"cambian":[8053,"v"],"camiseta":[2309,"n"],"campo":[2683,"n"],"cansado":[2314,"d"],"canta":[2315,"v"],"cantar":[2315,"v"],"caramelo":[2686,"n"],"carnaval":[3074,"n"],"casa":[2317,"n"],"cascos":[37857,"n"],"cayó":[4582,"v"],"caído":[4582,"v"],"cebolla":[2323,"n"],"celebran":[6969,"v"],"cena":[4592,"n"],"cenar":[4593,"v"],"cepillarse_los_dientes":[2326,"v"],"cepillo_de_dientes":[2694,"n"],"ceras":[4951,"n"],"cerdo":[2327,"n"],"cerrado":[4596,"d"],"cerrar":[2697,"v"],"chanclas":[3077,"n"],"chocas":[4551,"v"],"chocolate":[2334,"n"],"cielo":[6978,"n"],"cine":[4602,"n"],"clase":[5913,"n"],"coche":[2339,"n"],"coches":[2339,"n"],"cocina":[2341,"n"],"cocinar":[2342,"v"],"cocinero":[6985,"p"],"coge":[6452,"v"],"coger":[6452,"v"],"colegio":[3082,"n"],"come":[2349,"v"],"comer":[2349,"v"],"cometa":[2350,"n"],"comida":[4611,"n"],"comido":[2349,"v"],"como":[12313,"d"],"compartir":[15361,"v"],"compañero":[39421,"p"],"comprar":[6457,"v"],"conduce":[2712,"v"],"conducir":[2712,"v"],"conductor":[3019,"p"],"congelar":[36023,"v"],"contento":[3245,"d"],"contrario":[24753,"d"],"conversar":[3345,"v"],"corre":[2719,"v"],"correr":[2719,"v"],"corrido":[2719,"v"],"corta":[4615,"d"],"cortar":[2547,"v"],"crecer":[7002,"v"],"cuaderno":[2359,"n"],"cuadrado":[4616,"n"],"cuadro":[2360,"n"],"cuchara":[2362,"n"],"cuento":[2364,"n"],"cumpleaños":[3087,"n"],"cuna":[5980,"n"],"cuál":[26022,"m"],"cuándo":[22621,"m"],"círculo":[4603,"n"],"cómo":[22619,"m"],"da":[17038,"v"],"dame":[17038,"v"],"dan":[17038,"v"],"das":[17038,"v"],"debajo":[5437,"d"],"decir":[9692,"v"],"deja":[6215,"v"],"dejas":[6215,"v"],"del":[11712,"m"],"delante":[5438,"d"],"dentro":[5439,"d"],"derretir":[7011,"v"],"desayunado":[4625,"v"],"desayunamos":[4625,"v"],"desayunar":[4625,"v"],"desnudarse":[11232,"v"],"despacho":[5983,"n"],"despertarse":[8988,"v"],"después":[13080,"d"],"detrás":[5443,"d"],"dibujar":[8088,"v"],"dibujo":[11238,"n"],"dice":[9692,"v"],"dices":[9692,"v"],"dientes":[2737,"n"],"difícil":[4629,"d"],"director":[4631,"p"],"domingo":[6478,"n"],"dormido":[2369,"v"],"dormimos":[2369,"v"],"dormir":[2369,"v"],"dos":[2628,"d"],"ducha":[2370,"n"],"ducharse":[2371,"v"],"duele":[30620,"v"],"duerme":[2369,"v"],"día":[7022,"n"],"dónde":[7764,"m"],"eh":[4687,"v"],"empujar":[4638,"v"],"encender":[21818,"v"],"encima":[5451,"d"],"enfadado":[2374,"d"],"enfermo":[7040,"d"],"enjabonarse":[6547,"v"],"enjuagarse":[8560,"v"],"ensalada":[2377,"n"],"entiende":[11697,"v"],"entrar":[2742,"v"],"entras":[2742,"v"],"es":[5581,"v"],"escalera":[2379,"n"],"escapa":[21834,"v"],"escoba":[2693,"n"],"esconder":[4642,"v"],"esconderse":[4642,"v"],"escribir":[2380,"v"],"escucha":[2381,"v"],"escuchadme":[2381,"v"],"eso":[7091,"d"],"esperar":[8109,"v"],"esponja":[2749,"n"],"esquiar":[16701,"v"],"estornudar":[36149,"v"],"estrella":[2752,"n"],"está":[5466,"v"],"están":[5466,"v"],"estás":[5466,"v"],"explotar":[30954,"v"],"falta":[29064,"v"],"familia":[2392,"p"],"farola":[2393,"n"],"fiesta":[7099,"n"],"fila":[7102,"n"],"flor":[3102,"n"],"formas":[4651,"n"],"frase":[27768,"n"],"fregar":[3323,"v"],"frío":[4652,"d"],"fuego":[4664,"n"],"fuera":[5475,"d"],"fuerte":[4655,"d"],"fui":[2432,"v"],"gafas_de_sol":[3330,"n"],"galleta":[8312,"n"],"galletas":[2402,"n"],"gato":[2406,"n"],"girar":[6006,"v"],"globo":[2408,"n"],"gorra":[2411,"n"],"gracias":[8129,"s"],"grande":[4658,"d"],"grifo":[2414,"n"],"gritar":[4686,"v"],"guantes":[2415,"n"],"guardar":[5514,"v"],"guitarra":[2417,"n"],"gusta":[2418,"v"],"gustan":[2418,"v"],"ha":[9001,"v"],"habitación":[5988,"n"],"hablan":[3345,"v"],"hablar":[3345,"v"],"hace":[11749,"v"],"hacemos":[11749,"v"],"hacen":[11749,"v"],"hacer":[11749,"v"],"hacer_pis":[3429,"v"],"haces":[11749,"v"],"hambre":[35559,"n"],"hará":[11749,"v"],"has":[9001,"v"],"hay":[9001,"v"],"helado":[35209,"n"],"herida":[5484,"n"],"hermano":[2423,"p"],"hielo":[7128,"n"],"hola":[6009,"s"],"hombre":[4665,"p"],"hora":[7129,"n"],"horario":[6012,"n"],"hoy":[7131,"d"],"huevo":[2427,"n"],"humo":[6529,"n"],"invierno":[5493,"n"],"ir":[2432,"v"],"irse":[2432,"v"],"jabón":[2964,"n"],"juega":[2439,"v"],"jueves":[6536,"n"],"jugamos":[2439,"v"],"jugar":[2439,"v"],"juguete":[9813,"n"],"ladra":[7139,"v"],"ladrar":[7139,"v"],"lava":[5496,"v"],"lavarse":[5496,"v"],"lavarse_las_manos":[8975,"v"],"lavarse_los_dientes":[2326,"v"],"leche":[2445,"n"],"leer":[7141,"v"],"lento":[4676,"d"],"leo":[2485,"p"],"levantar":[6549,"v"],"león":[2449,"n"],"libro":[2450,"n"],"libros":[6641,"n"],"limpio":[4680,"d"],"linterna":[6138,"n"],"llama":[5905,"n"],"llamar":[4687,"v"],"llave":[8153,"n"],"llega":[11708,"v"],"llegas":[11708,"v"],"lleno":[4688,"d"],"lleva":[6139,"v"],"llevar":[6139,"v"],"llora":[3239,"v"],"llover":[7148,"v"],"lloviendo":[7148,"v"],"llueve":[7148,"v"],"luna":[2933,"n"],"lunes":[6554,"n"],"luz":[8619,"n"],"lápiz":[2440,"n"],"macarrones":[2455,"n"],"maestra":[2456,"p"],"maestro":[2457,"p"],"mamá":[2458,"p"],"mano":[2928,"n"],"manos":[9830,"n"],"manzana":[2462,"n"],"mariposa":[2465,"n"],"martes":[6557,"m"],"mañana":[7152,"d"],"mejor":[11470,"d"],"menos":[3200,"d"],"mesa":[3129,"n"],"miedo":[10261,"n"],"mira":[2474,"v"],"miércoles":[6563,"n"],"mochila":[2475,"n"],"mojado":[4697,"d"],"mojarse":[4697,"v"],"montar_en_bicicleta":[5517,"v"],"montaña":[2909,"n"],"morada":[2907,"d"],"morado":[2907,"d"],"mucha":[7168,"d"],"muchas":[7168,"d"],"mucho":[5521,"d"],"mujer":[4703,"p"],"muñeco":[3130,"n"],"muñeco_de_nieve":[3131,"n"],"más":[3220,"n"],"mí":[2617,"p"],"mío":[12264,"d"],"nadar":[6568,"v"],"naranja":[2483,"n"],"navidad":[3134,"n"],"necesita":[37160,"v"],"necesitas":[37160,"v"],"negras":[2886,"d"],"nieve":[3135,"n"],"ninguna":[5800,"d"],"ninguno":[5800,"m"],"niña":[2484,"p"],"niño":[2485,"p"],"niños":[6975,"p"],"no":[5526,"d"],"noche":[7181,"n"],"nubes":[39967,"n"],"nuevo":[4705,"d"],"oficina":[9092,"n"],"olvidar":[26258,"v"],"ordena":[2872,"v"],"ordenador":[2487,"n"],"orgulloso":[31408,"d"],"oscuro":[4710,"d"],"otoño":[5531,"n"],"oveja":[2489,"n"],"oye":[2381,"v"],"palabra":[9837,"n"],"palomitas":[5534,"n"],"pan":[2494,"n"],"pantalón":[2565,"n"],"papel":[8349,"n"],"papel_higiénico":[2862,"n"],"papelera":[2498,"n"],"papá":[2497,"p"],"paraguas":[2500,"n"],"parar":[7195,"v"],"pared":[2860,"n"],"parque":[2859,"n"],"pasa":[6581,"v"],"pasado":[9839,"d"],"pasar":[6581,"v"],"pasará":[6581,"v"],"pasea":[8649,"v"],"pasear":[8649,"v"],"pasta_de_dientes":[2858,"n"],"patio":[6204,"n"],"pañuelo":[5417,"n"],"pedir":[5441,"v"],"pegar":[2511,"v"],"peinarse":[2512,"v"],"peine":[2852,"n"],"pelo":[2851,"n"],"pelota":[3241,"n"],"peluche":[4945,"n"],"peluquero":[2849,"p"],"peluquería":[2850,"n"],"pensar":[8662,"v"],"pequeña":[4716,"d"],"pequeño":[4716,"d"],"pera":[2561,"n"],"perdón":[11625,"s"],"pero":[11377,"m"],"perro":[2517,"n"],"pescado":[2519,"n"],"pez":[2520,"n"],"pides":[5441,"v"],"piedra":[6594,"n"],"pijama":[2522,"n"],"pincho":[27260,"n"],"pintado":[2348,"v"],"pintar":[2348,"v"],"piscina":[3142,"n"],"pizarra":[2526,"n"],"pizza":[2527,"n"],"planta":[3143,"n"],"plantar":[2828,"v"],"plato":[2532,"n"],"platos":[37947,"n"],"playa":[2826,"n"],"plátano":[2530,"n"],"pocas":[5546,"d"],"pone":[6627,"v"],"poner":[6627,"v"],"pongo":[6627,"v"],"por_favor":[8195,"s"],"porque":[11348,"m"],"pregunta":[7217,"n"],"preguntar":[9840,"v"],"preocupado":[26985,"d"],"primavera":[5553,"n"],"protestar":[27469,"v"],"puedes":[11750,"v"],"puedo":[11750,"v"],"puerta":[3244,"n"],"puzle":[2540,"n"],"pájaro":[2490,"n"],"queda":[27206,"v"],"quemar":[6196,"v"],"querer":[5441,"v"],"queso":[2541,"n"],"quiere":[5441,"v"],"quieres":[5441,"v"],"quiero":[5441,"v"],"quita":[11751,"v"],"quitar":[11751,"v"],"quién":[9853,"p"],"qué":[22624,"m"],"quítate":[4638,"v"],"ratón":[2546,"n"],"rechazar":[29129,"v"],"recoger":[5514,"v"],"recreo":[6204,"n"],"regalan":[16025,"v"],"regalo":[3149,"n"],"regar":[2816,"v"],"regla":[2815,"n"],"reloj":[2549,"n"],"reír":[13354,"v"],"riega":[2816,"v"],"rodilla":[2810,"n"],"roja":[2808,"d"],"rojo":[2808,"d"],"romper":[4735,"v"],"ropa":[7233,"n"],"roto":[4736,"d"],"ruedas":[5566,"n"],"ruido":[36165,"n"],"rápido":[5306,"d"],"saber":[9034,"v"],"sal":[25576,"n"],"sale":[2806,"v"],"salir":[2806,"v"],"saludar":[6610,"v"],"sara":[2484,"p"],"sartén":[2558,"n"],"secar":[2566,"v"],"secarse":[2566,"v"],"seco":[4741,"d"],"sed":[7273,"n"],"seguro":[16029,"n"],"semilla":[8689,"n"],"semáforo":[2567,"n"],"sentarse":[6611,"v"],"siente":[30196,"v"],"silla":[3155,"n"],"sin":[7813,"m"],"sirve":[7247,"v"],"sofá":[2571,"n"],"sol":[2798,"n"],"solo":[7253,"d"],"sombrero":[2572,"n"],"sopa":[2573,"n"],"soplar":[4747,"v"],"sorprendido":[2574,"d"],"subir":[6617,"v"],"sucias":[4750,"d"],"sucio":[4750,"d"],"sueño":[5590,"n"],"sábado":[6605,"n"],"sí":[5584,"d"],"taburete":[3291,"n"],"tambor":[2578,"n"],"tarde":[7268,"n"],"tarta":[2579,"n"],"taza":[2582,"n"],"televisión":[25498,"n"],"teléfono":[2586,"n"],"tener":[7271,"v"],"tengo":[7271,"v"],"termina":[5358,"v"],"tiene":[7271,"v"],"tienes":[7271,"v"],"tijeras":[2591,"n"],"tira":[6542,"v"],"tirar":[6542,"v"],"tirita":[3404,"n"],"toalla":[2593,"n"],"tobogán":[4759,"n"],"toca":[3293,"v"],"todos":[5596,"d"],"torre":[6232,"n"],"tortuga":[2596,"n"],"trabajar":[2599,"v"],"tranquilo":[31310,"d"],"triste":[2606,"d"],"triángulo":[2604,"n"],"trompeta":[2607,"n"],"trueno":[3225,"n"],"turno":[7158,"n"],"tú":[2608,"p"],"une":[26817,"v"],"usas":[15485,"v"],"uñas":[2783,"n"],"va":[2432,"v"],"vaca":[2609,"n"],"vacío":[4767,"d"],"vamos":[2432,"v"],"van":[2432,"v"],"vaso":[2610,"n"],"ve":[2474,"v"],"velas":[6242,"n"],"vemos":[2474,"v"],"venido":[11708,"v"],"ventana":[2611,"n"],"verano":[5604,"n"],"verde":[4886,"d"],"vestido":[2613,"n"],"vestirse":[2781,"v"],"viene":[11708,"v"],"viernes":[6629,"n"],"vocabulario":[9837,"n"],"volar":[6246,"v"],"vuela":[6246,"v"],"váter":[2430,"n"],"y":[3047,"m"],"yo":[2617,"p"],"zanahoria":[2619,"n"],"zapato":[32923,"n"],"zapatos":[2622,"n"],"zumo":[11463,"n"],"árbol":[2256,"n"]};

/* =====================================================================
   CONTENIDO DE LAS ACTIVIDADES (separado del motor: ampliar aquí)
   - Todo texto se muestra pictografiado: cada palabra con su pictograma
     ARASAAC y su nombre escrito, enmarcado con el color de la clave Fitzgerald.
   - Palabras unidas con _ forman un solo pictograma (cepillo_de_dientes).
   - En cada ítem, la PRIMERA opción es la correcta.
   - Escenas: {i:'archivo'} lámina · {k:'pistas'} pictogramas grandes
              {c:'frase'} frase pictografiada · {p:['viñeta 1','viñeta 2']}
              {d:[['quién','frase'],...]} diálogo · {s:'frase con ___'}
   Láminas: Soyvisual (Fundación Orange) y ARASAAC, CC BY-NC-SA, tomadas de
   los materiales de Sonia Villanueva Garnica (Ejercitea) y Belinda Haro Castilla.
   ===================================================================== */
const C=(lvl,q,scene,...opts)=>({lvl,q,scene,opts});
const R=(lvl,t,steps,alt)=>({lvl,q:t,toks:steps.split(' / '),alt:alt||[]});
const AREAS=[
 {id:'voc',t:'Vocabulario',k:'vocabulario',c:'#E8771A',ch:'lumi'},
 {id:'inf',t:'Inferencias',k:'pensar',c:'#6C5CE7',ch:'bobo'},
 {id:'fra',t:'Frases',k:'frase',c:'#1C7ED6',ch:'kiri'},
 {id:'con',t:'Conceptos',k:'formas',c:'#C98A00',ch:'lumi'},
 {id:'pra',t:'Pragmática',k:'conversar',c:'#D6336C',ch:'bobo'}];

/* ---------- VOCABULARIO ---------- */
const CATS={comida:'comida',ropa:'ropa',aula:'colegio',casa:'casa',calle:'calle',higiene:'aseo'};
const OB=`manzana,plátano,pan,queso,huevo,leche,galleta,pizza,zumo,zanahoria|comida;
camiseta,pantalón,zapatos,calcetines,gorra,abrigo,vestido,bufanda,guantes|ropa;
lápiz,libro,tijeras,mochila,regla,ceras,ordenador,cuaderno,pizarra|aula;
cama,silla,sofá,puerta,bombilla,llave,cuchara,taza,reloj,teléfono,plato,mesa|casa;
coche,autobús,semáforo,bicicleta,árbol,papelera,paraguas,farola|calle;
cepillo_de_dientes,jabón,ducha,papel_higiénico,esponja,váter,toalla,peine|higiene`
 .split(';').flatMap(s=>{const [ws,cat]=s.trim().split('|');return ws.split(',').map(w=>({t:w,w,cat}))});
const FUN=`cuchara|comer sopa;tijeras|cortar papel;lápiz|escribir;cepillo_de_dientes|lavarse_los_dientes;cama|dormir;silla|sentarse;libro|leer;llave|abrir puerta;taza|beber leche;paraguas|no mojarse;reloj|saber hora;teléfono|llamar;jabón|lavarse_las_manos;bombilla|luz;abrigo|no tener frío;mochila|llevar libros;autobús|ir colegio;váter|hacer_pis;ceras|pintar;toalla|secarse;peine|peinarse`
 .split(';').map(s=>{const [o,fn]=s.split('|');return{o:OB.find(x=>x.w===o),fn}});
const RUT=[
 R(1,'desayunar','sentarse / desayunar / recoger'),
 R(1,'ir a dormir','pijama / lavarse_los_dientes / dormir'),
 R(1,'ir al colegio','mochila / autobús / colegio'),
 R(1,'lavarse las manos','abrir grifo / jabón / secarse'),
 R(2,'lavarse los dientes','cepillo_de_dientes / pasta_de_dientes / cepillarse_los_dientes / enjuagarse'),
 R(2,'vestirse','calzoncillos / calcetines / zapatos / abrigo'),
 R(2,'lavarse las manos','abrir grifo / jabón / aclarar / secarse'),
 R(2,'plantar','agujero / semilla / regar / planta'),
 R(3,'ducharse','desnudarse / abrir ducha / enjabonarse / aclarar / secarse'),
 R(3,'hacer un bocadillo','pan / cortar / queso / cerrar / comer'),
 R(3,'por la mañana','despertarse / vestirse / desayunar / mochila / colegio'),
 R(3,'lavarse los dientes','cepillo_de_dientes / pasta_de_dientes / cepillarse_los_dientes / enjuagarse / guardar')];

/* ---------- INFERENCIAS ---------- */
const INF_LAM=[ /* láminas del material (Soyvisual) */
 C(1,'¿Qué hace el hombre?',{i:'l/fr_09.jpg'},'apagar fuego','comer','dormir'),
 C(1,'¿Dónde están?',{i:'l/inf_10.jpg'},'parque','piscina','colegio','cocina'),
 C(1,'¿Qué hace la mujer?',{i:'l/inf_08.jpg'},'desayunar','dormir','nadar','pintar'),
 C(1,'¿Qué van a comer en el cine?',{i:'l/inf_06.jpg'},'palomitas','sopa','pescado','ensalada'),
 C(1,'¿Dónde están los niños?',{i:'l/L01.jpg'},'colegio','piscina','playa','cocina'),
 C(1,'¿Qué hace el cocinero?',{i:'l/L12.jpg'},'cortar cebolla','pintar pared','dormir','nadar'),
 C(2,'¿Cuándo es?',{i:'l/inf_03.jpg'},'verano','invierno','otoño','Navidad'),
 C(2,'¿Por qué tiene toalla la abuela?',{i:'l/inf_03.jpg'},'bañarse','frío','dormir','comer'),
 C(2,'¿Qué celebran?',{i:'l/inf_12.jpg'},'Navidad','cumpleaños','carnaval','verano'),
 C(2,'¿Qué hacen los abuelos?',{i:'l/inf_12.jpg'},'cenar','desayunar','nadar','dormir'),
 C(2,'¿Cómo ha venido el niño al colegio?',{i:'l/L01.jpg'},'coche','bicicleta','autobús','barco'),
 C(2,'¿Para qué lleva el perro la pelota?',{i:'l/inf_10.jpg'},'jugar','comer','dormir','bañarse'),
 C(2,'¿Qué quiere el perro?',{i:'l/fr_21.jpg'},'pasear','dormir','bañarse','comer'),
 C(3,'¿Por qué se cayó el hombre?',{i:'l/L02.jpg'},'taburete','escalera','bicicleta','coche'),
 C(3,'¿Qué es más seguro para subir?',{i:'l/L02.jpg'},'escalera','taburete','silla','mesa'),
 C(3,'¿Quién ha pintado el dibujo?',{i:'l/inf_13.jpg'},'niña','mamá','abuelo','maestra'),
 C(3,'¿De quién es el cumpleaños?',{i:'l/inf_15.jpg'},'bebé','niña','niño','abuela'),
 C(3,'¿Quién se ha comido la tarta?',{i:'l/fr_33.jpg'},'papá','bebé','mamá','perro'),
 C(3,'¿Cómo se siente el maestro?',{i:'l/fr_40.jpg'},'enfadado','contento','dormido','tranquilo'),
 C(3,'¿Les gusta la sopa a los niños?',{i:'l/fr_29.jpg'},'no','sí')];
const INF_CE=[
 C(1,'¿Qué pasará?',{c:'el hielo está al sol'},'derretir','crecer','volar'),
 C(1,'¿Qué pasará?',{c:'el globo toca un pincho'},'explotar','volar','dormir'),
 C(1,'¿Qué le pasa al niño?',{c:'llueve y no tiene paraguas'},'mojado','calor','dormido'),
 C(1,'¿Qué pasará con el helado?',{c:'hace mucho calor'},'derretir','congelar','crecer'),
 C(2,'¿Qué ha pasado?',{k:'pelota ventana roto'},'romper ventana','llover','cantar','cocinar'),
 C(2,'¿Qué pasará?',{k:'semilla regar sol'},'crecer flor','secar','piedra','pez'),
 C(2,'¿Qué pasará ahora?',{k:'tarta velas cumpleaños'},'soplar velas','dormir','ducharse','barrer'),
 C(2,'¿Qué hará el coche?',{k:'semáforo rojo coche'},'parar','correr','girar','aparcar'),
 C(3,'¿Por qué no va al colegio?',{k:'niño enfermo cama'},'enfermo','cumpleaños','playa','autobús'),
 C(3,'¿Qué ha pasado con la comida?',{k:'sartén fuego humo'},'quemar','congelar','tarta','sal'),
 C(3,'¿Qué pasará con el muñeco de nieve?',{k:'muñeco_de_nieve sol calor'},'derretir','sombrero','correr','crecer')];
const INF_NEED=[
 C(1,'¿Qué necesita?',{c:'el niño tiene mucho frío'},'abrigo','helado','gafas_de_sol','bañador'),
 C(1,'¿Qué necesita?',{c:'el niño tiene mucho sueño'},'cama','pelota','bicicleta','televisión'),
 C(1,'¿Qué necesita?',{c:'está lloviendo'},'paraguas','gafas_de_sol','chanclas','cometa'),
 C(1,'¿Qué necesita?',{c:'tiene las manos sucias'},'jabón','chocolate','ceras','libro'),
 C(1,'¿Qué necesita?',{c:'tiene mucha sed'},'agua','bufanda','galleta','abrigo'),
 C(2,'¿Qué necesita?',{k:'niño herida rodilla'},'tirita','caramelo','pelota','calcetines'),
 C(2,'¿Qué necesita?',{k:'niño oscuro miedo'},'linterna','gafas_de_sol','gorra','cuchara'),
 C(2,'¿Qué necesita?',{k:'puerta cerrar'},'llave','cuchara','regla','esponja'),
 C(2,'¿Qué necesita?',{k:'niño estornudar'},'pañuelo','helado','globo','pelota'),
 C(2,'¿Qué necesita?',{k:'niño hambre'},'comida','cama','calcetines','televisión'),
 C(3,'¿Qué necesita?',{c:'no entiende el cuento'},'preguntar maestra','cerrar libro','dormir','correr'),
 C(3,'¿Qué necesita para la piscina?',{k:'niño piscina'},'bañador','bufanda','guantes','cuaderno'),
 C(3,'¿Qué necesita la planta?',{k:'planta seco sol'},'agua','calcetines','pizza','teléfono'),
 C(3,'¿Qué necesita?',{c:'hay mucho ruido'},'cascos','tambor','altavoz','trompeta'),
 C(3,'¿Qué necesita para la fiesta?',{k:'fiesta cumpleaños amiga'},'regalo','escoba','cepillo_de_dientes','esponja')];
const EMOS=['contento','triste','enfadado','asustado','sorprendido','cansado','avergonzado','orgulloso','preocupado'];
const E=(lvl,sc,ok,...d)=>C(lvl,'¿Cómo se siente?',sc,ok,...d);
const INF_EMO=[
 E(1,{k:'contento'},'contento','triste','enfadado'),E(1,{k:'triste'},'triste','contento','sorprendido'),
 E(1,{k:'enfadado'},'enfadado','contento','cansado'),E(1,{k:'asustado'},'asustado','contento','cansado'),
 E(2,{c:'le regalan un juguete'},'contento','triste','enfadado','asustado'),
 E(2,{c:'su peluche se ha roto'},'triste','contento','sorprendido','cansado'),
 E(2,{c:'un perro grande ladra fuerte'},'asustado','contento','cansado','orgulloso'),
 E(2,{c:'un niño le quita la pelota'},'enfadado','contento','cansado','sorprendido'),
 E(2,{c:'ha corrido mucho'},'cansado','enfadado','sorprendido','asustado'),
 E(3,{c:'su amigo no le deja jugar'},'triste','contento','sorprendido','orgulloso'),
 E(3,{c:'se le cae la bandeja delante de todos'},'avergonzado','contento','orgulloso','cansado'),
 E(3,{c:'termina un puzle difícil solo'},'orgulloso','triste','asustado','avergonzado'),
 E(3,{c:'cambian el horario sin avisar'},'preocupado','contento','orgulloso','cansado'),
 E(3,{c:'oye un trueno por la noche'},'asustado','contento','orgulloso','avergonzado')];
const INF_HIST=[
 C(1,'¿Dónde está la pelota?',{p:['Leo juega con la pelota','la pelota se queda en el árbol']},'árbol','cama','coche','colegio'),
 C(1,'¿Qué pasará?',{p:['Sara planta una semilla','la riega cada día']},'crecer flor','pez','coche','pizza'),
 C(1,'¿Qué dice Sara?',{p:['es el cumpleaños de Sara','el abuelo le da un regalo']},'gracias','adiós','no','hola'),
 C(2,'¿Qué ha pasado?',{p:['Leo sale de casa','llega al colegio','no tiene mochila']},'olvidar mochila','comer manzana','bicicleta','cumpleaños'),
 C(2,'¿Por qué coge el paraguas?',{p:['Sara ve nubes negras','coge el paraguas','sale a la calle']},'llover','sol','cumpleaños','perro'),
 C(2,'¿Qué le pasa a Leo?',{p:['Leo no ha desayunado','es la hora del recreo','mira una manzana']},'hambre','sueño','frío','enfadado'),
 C(2,'¿Cómo se siente Sara?',{p:['Sara pasea al perro','el perro se escapa','Sara busca al perro']},'preocupado','contento','cansado','sorprendido'),
 C(3,'¿Cómo se siente la abuela?',{p:['Leo hace un dibujo','se lo da a la abuela','la abuela lo abraza']},'contento','enfadado','asustado','cansado'),
 C(3,'¿Por qué Leo dice perdón?',{p:['Sara hace una torre','Leo la tira sin querer','Leo dice perdón']},'tirar torre','regalo','casa','galleta'),
 C(3,'¿Qué hará la maestra?',{p:['Sara corre en el patio','Sara se cae','la maestra se acerca']},'ayudar','tarta','televisión','coche')];

/* ---------- FRASES ---------- */
/* Construye la frase: lámina + ¿quién? ¿qué? ¿dónde? ¿cuándo? (de tus fichas) */
const F=(img,qui,que,don,cua)=>{const k=img.replace(/^l\/|\.jpg$/g,'');const g=FR_SAY[k];return{img,qui,que,don,cua,g,pl:!!g&&/^(los|las)\b/i.test(g[0])}};
/* Frase dicha en voz alta al construirla, gramaticalmente correcta: [quién, qué hace, dónde, cuándo].
   El sujeto en plural cambia las preguntas (¿quiénes están?, ¿qué hacen?...). Clave = nombre de la lámina. */
const FR_SAY={"L01": ["El niño", "habla", "en el colegio", ""], "L03": ["La abuela", "habla por teléfono", "en casa", ""], "L04": ["Los abuelos", "hablan", "en el parque", ""], "L05": ["Papá", "va a la piscina", "", "en verano"], "L06": ["Los abuelos", "van a la playa", "", "en verano"], "L07": ["Mamá", "va al parque", "", ""], "L08": ["El niño", "pinta la pared", "en casa", ""], "L09": ["La abuela", "pinta un cuadro", "en el campo", ""], "L10": ["La mujer", "dibuja una casa", "en la oficina", ""], "L11": ["Los niños", "dibujan", "en el colegio", ""], "L12": ["El cocinero", "corta cebolla", "en la cocina", ""], "L13": ["El peluquero", "corta el pelo", "en la peluquería", ""], "L14": ["Mamá", "corta las uñas", "en el baño", ""], "L15": ["La abuela", "corta el pan", "en la cocina", ""], "fr_01a": ["El niño", "juega con la arena", "en la playa", "en verano"], "fr_01b": ["Mamá", "pasea", "", "en invierno"], "fr_02a": ["El niño", "se viste", "en la habitación", "por la mañana"], "fr_02b": ["La niña", "se ducha", "en el baño", ""], "fr_03b": ["El niño", "duerme", "en la cama", "por la noche"], "fr_06a": ["Mamá", "pasea", "por el parque", "en otoño"], "fr_08a": ["El hombre", "monta_en_bicicleta", "por el campo", "por la tarde"], "fr_09": ["El bombero", "apaga el fuego", "en la calle", ""], "fr_11b": ["Los niños", "hacen un muñeco_de_nieve", "en el parque", "en invierno"], "fr_13a": ["La mujer", "friega los platos", "en la cocina", ""], "fr_14a": ["Los niños", "esquían", "en la montaña", "en invierno"], "fr_15b": ["El hombre", "pinta la pared", "en casa", ""], "fr_17a": ["El maestro", "escribe en la pizarra", "en el colegio", ""], "fr_20a": ["El hombre", "trabaja con el ordenador", "en la oficina", ""], "fr_25a": ["La niña", "desayuna", "", "por la mañana"], "fr_26a": ["La niña", "cena", "", "por la noche"], "fr_35a": ["La familia", "come", "en el campo", "en primavera"]};
const FR_BUILD=[
 F('l/L01.jpg','niño','hablar','colegio',''),F('l/L03.jpg','abuela','hablar teléfono','casa',''),
 F('l/L04.jpg','abuelos','hablar','parque',''),F('l/L05.jpg','papá','ir piscina','','verano'),
 F('l/L06.jpg','abuelos','ir playa','','verano'),F('l/L07.jpg','mamá','ir parque','',''),
 F('l/L08.jpg','niño','pintar pared','casa',''),F('l/L09.jpg','abuela','pintar cuadro','campo',''),
 F('l/L10.jpg','mujer','dibujar casa','oficina',''),F('l/L11.jpg','niños','dibujar','colegio',''),
 F('l/L12.jpg','cocinero','cortar cebolla','cocina',''),F('l/L13.jpg','peluquero','cortar pelo','peluquería',''),
 F('l/L14.jpg','mamá','cortar uñas','baño',''),F('l/L15.jpg','abuela','cortar pan','cocina',''),
 F('l/fr_01a.jpg','niño','jugar arena','playa','verano'),F('l/fr_01b.jpg','mamá','pasear','','invierno'),
 F('l/fr_02a.jpg','niño','vestirse','habitación','mañana'),F('l/fr_02b.jpg','niña','ducharse','baño',''),
 F('l/fr_03b.jpg','niño','dormir','cama','noche'),F('l/fr_06a.jpg','mamá','pasear','parque','otoño'),
 F('l/fr_08a.jpg','hombre','montar_en_bicicleta','campo','tarde'),F('l/fr_09.jpg','bombero','apagar fuego','calle',''),
 F('l/fr_11b.jpg','niños','hacer muñeco_de_nieve','parque','invierno'),F('l/fr_13a.jpg','mujer','fregar platos','cocina',''),
 F('l/fr_14a.jpg','niños','esquiar','montaña','invierno'),F('l/fr_15b.jpg','hombre','pintar pared','casa',''),
 F('l/fr_17a.jpg','maestro','escribir pizarra','colegio',''),F('l/fr_20a.jpg','hombre','trabajar ordenador','oficina',''),
 F('l/fr_25a.jpg','niña','desayunar','','mañana'),F('l/fr_26a.jpg','niña','cenar','','noche'),
 F('l/fr_35a.jpg','familia','comer','campo','primavera')];
const QUI=['niño','niña','niños','mamá','papá','abuela','abuelos','hombre','mujer','cocinero','peluquero','bombero','maestro','familia'];
const DON=['casa','colegio','parque','playa','piscina','calle','cocina','baño','habitación','cama','campo','montaña','oficina','peluquería'];
const CUA=['mañana','tarde','noche','verano','invierno','otoño','primavera'];
const FR_ORD=[
 R(1,'','niño / comer'),R(1,'','gato / dormir'),R(1,'','yo / querer / agua'),R(1,'','mamá / beber / leche'),R(1,'','perro / correr'),R(1,'','niña / leer / cuento'),
 R(2,'','la niña / comer / una manzana'),R(2,'','el perro / jugar / en el parque'),R(2,'','mi hermano / tener / una pelota'),R(2,'','los niños / ir / al colegio'),R(2,'','papá / cocinar / la cena'),
 R(3,'','yo / poner / abrigo / porque / frío'),R(3,'','yo / querer / jugar / pero / llover'),R(3,'','Sara / lavarse_las_manos / antes / comer'),R(3,'','el perro / ladrar / porque / hambre')];
const FR_COMP=[
 C(1,'¿Qué falta?',{s:'el niño ___ pan'},'comer','dormir','nadar'),
 C(1,'¿Qué falta?',{s:'el pez ___ en el agua'},'nadar','andar','leer'),
 C(1,'¿Qué falta?',{s:'el bebé ___ en la cuna'},'dormir','correr','conducir'),
 C(1,'¿Qué falta?',{s:'la niña ___ agua'},'beber','leer','cortar'),
 C(1,'¿Qué falta?',{s:'yo ___ un cuento'},'leer','beber','dormir'),
 C(2,'¿Qué falta?',{s:'la niña come ___'},'manzana','coche','silla','zapato'),
 C(2,'¿Qué falta?',{s:'___ vuela en el cielo'},'pájaro','pez','tortuga','vaca'),
 C(2,'¿Qué falta?',{s:'mamá lava ___'},'platos','nubes','árbol','luna'),
 C(2,'¿Qué falta?',{s:'el niño se pone ___'},'zapatos','pizza','televisión','árbol'),
 C(2,'¿Qué falta?',{s:'___ conduce el autobús'},'conductor','gato','bebé','pez'),
 C(3,'¿Dónde?',{s:'el niño se ducha en ___'},'baño','cocina','parque','colegio'),
 C(3,'¿Dónde?',{s:'el cocinero corta la cebolla en ___'},'cocina','playa','cama','autobús'),
 C(3,'¿Cuándo?',{s:'la niña duerme por ___'},'noche','mañana','verano','otoño'),
 C(3,'¿Cuándo?',{s:'hacemos un muñeco_de_nieve en ___'},'invierno','verano','primavera','otoño')];
const FR_TRANS=[
 C(1,'¿Cuál dice NO?',{s:'el gato duerme'},'el gato no duerme','el gato duerme'),
 C(1,'¿Cuál dice NO?',{s:'Leo come'},'Leo no come','Leo come'),
 C(1,'¿Cuál dice NO?',{s:'quiero agua'},'no quiero agua','quiero agua'),
 C(2,'¿Cuál pregunta?',{s:'Sara tiene un perro'},'¿Sara tiene un perro?','Sara tiene un perro','Sara no tiene un perro'),
 C(2,'¿Cuál dice NO?',{s:'me gusta el queso'},'no me gusta el queso','me gusta el queso','¿te gusta el queso?'),
 C(3,'Pregunta dónde está el gato',{k:'gato'},'¿dónde está el gato?','¿quién está el gato?','¿cuándo está el gato?','el gato está'),
 C(3,'Pregunta quién tiene la pelota',{k:'pelota'},'¿quién tiene la pelota?','¿dónde tiene la pelota?','¿cuándo tiene la pelota?','tiene la pelota'),
 C(3,'Pregunta cuándo viene la abuela',{k:'abuela'},'¿cuándo viene la abuela?','¿quién viene la abuela?','¿dónde viene la abuela?','la abuela viene')];
const K=(lvl,s,ok,...d)=>C(lvl,'¿Qué palabra une?',{s},ok,...d);
const FR_CON=[
 K(1,'Leo come pan ___ bebe leche','y','porque'),K(1,'tengo un perro ___ un gato','y','porque'),K(1,'Sara canta ___ baila','y','porque'),
 K(2,'me pongo el abrigo ___ tengo frío','porque','y','pero'),K(2,'Leo llora ___ le duele','porque','y','pero'),K(2,'bebo agua ___ tengo sed','porque','y','pero'),
 K(3,'quiero ir al parque ___ llueve','pero','porque','y'),K(3,'me gusta el helado ___ hoy no quiero','pero','porque','y'),K(3,'tengo hambre ___ como un bocadillo','y','pero','porque')];

/* ---------- CONCEPTOS ---------- */
const COLORS=[{n:'rojo',h:'#E03131'},{n:'azul',h:'#1971C2'},{n:'amarillo',h:'#F5C400'},{n:'verde',h:'#2F9E44'},{n:'naranja',h:'#F76707'},{n:'morado',h:'#862E9C'}];
const SHAPES=['círculo','cuadrado','triángulo','estrella'];
const PAIRS=[['grande','pequeño'],['caliente','frío'],['día','noche'],['rápido','lento'],['abierto','cerrado'],['alto','bajo'],['mojado','seco'],['arriba','abajo'],['contento','triste'],['encender','apagar'],['lleno','vacío'],['limpio','sucio']];
const O=(lvl,q,grp,odd)=>({lvl,q,opts:[odd,...grp]});
const CON_ODD=[
 O(1,'¿Cuál no va?',['manzana','plátano','pera'],'coche'),O(1,'¿Cuál no va?',['perro','gato','ratón'],'cuchara'),
 O(1,'¿Cuál no va?',['camiseta','pantalón','calcetines'],'pizza'),O(1,'¿Cuál no va?',['coche','autobús','bicicleta'],'pez'),
 O(2,'¿Cuál no va?',['vaca','cerdo','oveja'],'león'),O(2,'¿Cuál no va?',['guitarra','tambor','trompeta'],'pelota'),
 O(2,'¿Cuál no va?',['lápiz','libro','tijeras'],'cama'),O(2,'¿Cuál no va?',['jabón','cepillo_de_dientes','toalla'],'plátano'),
 O(3,'¿Cuál no vuela?',['pájaro','mariposa','avión'],'pez'),O(3,'¿Cuál no se come?',['pan','queso','manzana'],'calcetines'),
 O(3,'¿Cuál no es frío?',['hielo','muñeco_de_nieve','helado'],'fuego'),O(3,'¿Cuál no tiene ruedas?',['coche','bicicleta','autobús'],'caballo')];
const CON_TIME=[
 C(1,'¿Cuándo desayunamos?',{k:'desayunar'},'mañana','noche'),C(1,'¿Cuándo dormimos?',{k:'dormir'},'noche','mañana'),
 C(1,'¿Cuándo vemos la luna?',{k:'luna'},'noche','día'),C(1,'¿Cuándo vamos al colegio?',{k:'colegio'},'mañana','noche'),
 C(2,'¿Qué va antes?',{k:'zapatos'},'calcetines','salir','dormir'),C(2,'¿Qué va después de comer?',{k:'comer'},'lavarse_los_dientes','comprar','cocinar'),
 C(2,'¿Qué va antes de comer la tarta?',{k:'tarta'},'soplar velas','fregar','dormir'),C(2,'¿Qué va después de ducharse?',{k:'ducharse'},'secarse','enjabonarse','abrir grifo')];
const DAYS=['lunes','martes','miércoles','jueves','viernes','sábado','domingo'];

/* ---------- PRAGMÁTICA ---------- */
const PRA_SIT=[
 C(1,'¿Qué dices?',{c:'llegas al colegio por la mañana'},'buenos_días','buenas_noches'),
 C(1,'¿Qué dices?',{c:'te dan un regalo'},'gracias','adiós'),
 C(1,'¿Qué haces?',{c:'no puedes abrir el zumo'},'pedir ayuda','tirar'),
 C(1,'¿Qué haces?',{c:'hay fila en el tobogán'},'esperar turno','empujar'),
 C(2,'¿Qué dices?',{c:'quieres el lápiz de tu compañero'},'¿me dejas el lápiz, por_favor?','¡dame!','coger sin preguntar'),
 C(2,'¿Qué haces?',{c:'te has caído y te duele'},'decir maestra','callar','pegar'),
 C(2,'¿Qué haces?',{c:'tienes dos galletas y tu amigo ninguna'},'compartir','esconder','reír'),
 C(2,'¿Qué haces?',{c:'hay mucho ruido'},'pedir cascos','gritar','correr'),
 C(3,'¿Qué dices?',{c:'tu amigo está triste'},'¿te ayudo?','reír','irse','el mío es mejor'),
 C(3,'¿Qué dices?',{c:'quieres jugar con los niños'},'¿puedo jugar?','quitar pelota','¡ahora yo!','esconderse'),
 C(3,'¿Qué dices?',{c:'chocas sin querer con una niña'},'perdón','¡quítate!','callar','reír'),
 C(3,'¿Qué dices?',{c:'no te gusta la comida'},'no, gracias','¡qué asco!','tirar','gritar')];
const T2=(lvl,line,...o)=>C(lvl,'¿Qué dices ahora?',{d:[['adulto',line],['yo','…']]},...o);
const PRA_TURN=[
 T2(1,'hola','hola','manzana'),T2(1,'¿quieres agua?','sí, por_favor','zapatos'),T2(1,'adiós','adiós','macarrones'),
 T2(2,'¿cómo estás?','bien','coche rojo','lunes'),T2(2,'¿qué has comido?','macarrones','dormir','hola'),T2(2,'¿qué te gusta?','pintar','calcetines','adiós'),
 T2(3,'ayer fui a la playa','¿con quién?','me gustan los coches','libro azul','adiós'),
 T2(3,'me duele la cabeza','¿aviso a alguien?','¿jugamos?','reír','pizza'),
 T2(3,'tengo un perro nuevo','¿cómo se llama?','tengo sed','televisión','adiós')];
const I=(lvl,line,ok,...d)=>C(lvl,'¿Qué hace el niño?',{d:[['niño',line]]},ok,...d);
const PRA_INT=[
 I(1,'¡hola, Sara!','saludar','pedir'),I(1,'¿me das agua?','pedir','saludar'),I(1,'¡buenos_días!','saludar','pedir'),
 I(2,'¿dónde está el baño?','preguntar','pedir','saludar'),I(2,'¿me ayudas?','pedir','preguntar','saludar'),I(2,'¿qué hora es?','preguntar','saludar','pedir'),
 I(3,'¡eso es mío!','protestar','pedir','rechazar','saludar'),I(3,'no, gracias','rechazar','protestar','preguntar','pedir'),
 I(3,'¡me toca a mí!','protestar','rechazar','saludar','preguntar'),I(3,'no quiero ir','rechazar','protestar','pedir','saludar')];
const PRA_POL=[
 C(1,'¿Qué dices?',{c:'te dan algo'},'gracias','adiós'),C(1,'¿Qué dices?',{c:'pides algo'},'por_favor','hola'),
 C(1,'¿Qué dices?',{c:'llegas a casa de la abuela'},'hola','perdón'),C(1,'¿Qué dices?',{c:'chocas con alguien'},'perdón','hola'),
 C(2,'¿Cuál es amable?',{c:'quieres agua'},'¿me das agua, por_favor?','¡agua!','coger vaso'),
 C(2,'¿Cuál es amable?',{c:'te ayudan con los zapatos'},'gracias','callar','¡yo solo!'),
 C(2,'¿Cuál es amable?',{c:'quieres pasar'},'¿puedo pasar, por_favor?','empujar','¡quita!'),
 C(3,'¿Qué es lo mejor?',{c:'entras en el despacho del director'},'buenos_días, ¿puedo pasar?','¡eh, tú!','entrar sin llamar','callar'),
 C(3,'¿Qué es lo mejor?',{c:'necesitas ir al baño en clase'},'levantar mano y pedir','salir sin avisar','gritar','callar'),
 C(3,'¿Qué es lo mejor?',{c:'dos adultos hablan y necesitas algo'},'perdón, ¿puedo hablar?','gritar','tirar ropa','¡escuchadme!')];

const STK=['🌟','🚀','🐢','🦊','🌈','🍉','🐳','🦋','🚂','🎈','🐙','🌻','🦖','🍩','🐝','🪐','🚁','🐧','🎸','🦒','🏰','🍓','⛵','🐞'];
const OKP=['¡Muy bien!','¡Genial!','¡Lo has conseguido!','¡Fenomenal!','¡Sí, eso es!'];
const NOP=['Casi. Prueba otra vez.','Vamos a intentarlo otra vez.','Mira bien y prueba otra vez.'];

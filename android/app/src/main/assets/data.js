window.DIETA_DATA = {
  foodGroups: [
    {
      id: 'cereales',
      name: 'Pasta, arroz y cereales',
      icon: '🍝',
      items: [
        {
          name: 'Pasta blanca bien cocida',
          status: 'recomendado',
          detail: 'Blandita (no al dente), con un hilo de aceite de oliva virgen extra. Sin ajo, cebolla ni salsas pesadas.',
          keywords: 'pasta macarrones espaguetis tallarines fideos blanco'
        },
        {
          name: 'Arroz blanco bien cocido',
          status: 'recomendado',
          detail: 'Hervido en agua o caldo suave desgrasado. Muy fácil de digerir y bajo en gas.',
          keywords: 'arroz blanco caldoso'
        },
        {
          name: 'Sémola de trigo o arroz',
          status: 'recomendado',
          detail: 'Ideal en sopas templadas o preparaciones muy suaves.',
          keywords: 'semola crema arroz trigo'
        },
        {
          name: 'Pan blanco tostado o biscotes',
          status: 'recomendado',
          detail: 'Más digestivo que el pan blando del día porque el almidón está parcialmente dextrinado.',
          keywords: 'pan tostado biscotes tostadas blanco'
        },
        {
          name: 'Pan blanco del día',
          status: 'precaucion',
          detail: 'En poca cantidad. La miga fresca y blanda fermenta más fácilmente que el pan tostado.',
          keywords: 'pan barra miga fresco blanco'
        },
        {
          name: 'Avena muy cocida',
          status: 'precaucion',
          detail: 'En papilla suave con agua o leche sin lactosa. Probar en poca cantidad según tolerancia (en exceso aporta fructanos/fibra soluble fermentable).',
          keywords: 'avena copos gachas papilla'
        },
        {
          name: 'Galletas sencillas tipo María',
          status: 'precaucion',
          detail: 'Poca cantidad, sin fibra añadida, sin chocolate y sin edulcorantes.',
          keywords: 'galletas maria desayuno'
        },
        {
          name: 'Pasta, arroz y pan integrales',
          status: 'evitar',
          detail: 'Su alto contenido en fibra insoluble y semillas aumenta los gases, la hinchazón y el dolor.',
          keywords: 'integral fibra semillas salvado multicereales'
        },
        {
          name: 'Pan recién horneado con mucha miga',
          status: 'evitar',
          detail: 'Fermenta con rapidez en el aparato digestivo y produce distensión abdominal.',
          keywords: 'pan caliente recien horneado miga'
        },
        {
          name: 'Bollería industrial, hojaldres y snacks',
          status: 'evitar',
          detail: 'Grasas pesadas y azúcares que retrasan el vaciado gástrico y empeoran la acidez y los gases.',
          keywords: 'bolleria cruasan hojaldre donuts patatas bolsa snacks'
        },
        {
          name: 'Productos "sin azúcar" (sorbitol, xilitol, manitol)',
          status: 'evitar',
          detail: 'Los polialcoholes fermentan intensamente en el intestino y provocan gases y cólicos.',
          keywords: 'sin azucar sorbitol xilitol manitol maltitol edulcorante'
        }
      ]
    },
    {
      id: 'verduras',
      name: 'Patata y verduras',
      icon: '🥔',
      items: [
        {
          name: 'Patata cocida, al vapor o en puré',
          status: 'recomendado',
          detail: 'Siempre sin piel y bien tierna. Es una base excelente, energética y muy bien tolerada.',
          keywords: 'patata pure hervida vapor'
        },
        {
          name: 'Judía / alubia verde tierna',
          status: 'recomendado',
          detail: 'Bien cocida y sin hebras. De las verduras de vaina mejor toleradas y con menos gas.',
          keywords: 'judia verde alubia verde vaina bajoca'
        },
        {
          name: 'Zanahoria bien cocida',
          status: 'recomendado',
          detail: 'Suave, protege la mucosa gástrica y genera muy poca fermentación.',
          keywords: 'zanahoria cocida'
        },
        {
          name: 'Calabacín pelado y sin pepitas',
          status: 'recomendado',
          detail: 'Muy digestivo hervido, al vapor o en puré fino.',
          keywords: 'calabacin'
        },
        {
          name: 'Calabaza cocida o en crema',
          status: 'recomendado',
          detail: 'Dulce, suave y muy agradable para el estómago sensible.',
          keywords: 'calabaza crema'
        },
        {
          name: 'Puntas de espárrago blanco en conserva',
          status: 'recomendado',
          detail: 'Bien escurridas y sin la parte fibrosa del tallo.',
          keywords: 'esparrago blanco puntas conserva'
        },
        {
          name: 'Borraja (precaución hepática)',
          status: 'precaucion',
          detail: 'Contiene alcaloides pirrolizidínicos que se metabolizan en el hígado (precaución especial con quimioterapia, según EFSA/AESAN). Si se consume, hacerlo solo de forma ocasional, únicamente tallos comerciales bien pelados y cocidos (nunca hojas, flores ni infusiones) y consultando con el oncólogo; priorizar judía verde, calabacín o zanahoria.',
          keywords: 'borraja hervida alcaloides higado'
        },
        {
          name: 'Acelga (solo hoja tierna)',
          status: 'precaucion',
          detail: 'Usar únicamente la parte tierna de la hoja, desechar la penca fibrosa y tomar poca cantidad.',
          keywords: 'acelga penca hoja verde'
        },
        {
          name: 'Espinaca cocida',
          status: 'precaucion',
          detail: 'Poca cantidad y sin tallos. Puede fermentar algo más en intestinos sensibles.',
          keywords: 'espinaca hoja verde'
        },
        {
          name: 'Boniato / batata cocida o asada sin piel',
          status: 'precaucion',
          detail: 'Suave para el estómago en poca cantidad; en raciones grandes puede producir gases por su contenido en manitol.',
          keywords: 'boniato batata camote'
        },
        {
          name: 'Aguacate',
          status: 'precaucion',
          detail: 'En poca cantidad (1/4 de pieza) aporta calorías saludables; en ración grande aporta mucha grasa y sorbitol (gases y pesadez).',
          keywords: 'aguacate palta'
        },
        {
          name: 'Puerro (solo un trocito verde)',
          status: 'precaucion',
          detail: 'Solo para dar sabor suave al caldo y retirar después antes de comer o triturar.',
          keywords: 'puerro caldo'
        },
        {
          name: 'Ensaladas y verduras crudas',
          status: 'evitar',
          detail: 'Lechuga, tomate crudo, pepino, zanahoria cruda: producen muchos gases y además implican riesgo microbiológico si bajan las defensas en quimioterapia.',
          keywords: 'ensalada crudo lechuga tomate pepino zanahoria cruda'
        },
        {
          name: 'Germinados crudos (brotes de soja, alfalfa)',
          status: 'evitar',
          detail: 'Alto riesgo de contaminación bacteriana (E. coli, Salmonella, Listeria) durante la quimioterapia según NCI/MSKCC.',
          keywords: 'germinados brotes soja alfalfa crudos'
        },
        {
          name: 'Crucíferas (col, coliflor, brócoli, repollo)',
          status: 'evitar',
          detail: 'Incluye coles de Bruselas y lombarda. Son muy flatulentas por sus compuestos de azufre y fibra.',
          keywords: 'col coliflor brocoli repollo bruselas lombarda berza'
        },
        {
          name: 'Alcachofas, cebolla, ajo, pimiento y rábanos',
          status: 'evitar',
          detail: 'Incluye puerro entero. Ricos en compuestos fermentables e irritantes gástricos que disparan los gases y el ardor.',
          keywords: 'alcachofa cebolla ajo pimiento rabano puerro'
        }
      ]
    },
    {
      id: 'pures',
      name: 'Purés y sopas',
      icon: '🥣',
      items: [
        {
          name: 'Purés suaves enriquecidos con proteína',
          status: 'recomendado',
          detail: 'Base de patata, zanahoria, calabacín pelado y calabaza, pasados muy finos. Añadir huevo cocido, pollo o merluza triturados y un hilo de aceite de oliva en crudo para nutrir sin llenar solo de agua.',
          keywords: 'pure crema verduras enriquecido proteina'
        },
        {
          name: 'Clara de huevo pasteurizada cocinada (para enriquecer)',
          status: 'recomendado',
          detail: 'Según guías ESPEN/SEEN, añadir clara pasteurizada y cocinarla bien dentro de purés o sopas suma proteína de altísima digestibilidad sin aumentar el volumen del plato.',
          keywords: 'clara huevo pasteurizada enriquecer proteina pure'
        },
        {
          name: 'Sopas templadas con caldo desgrasado',
          status: 'recomendado',
          detail: 'Con fideos finos, sémola o arroz en caldo de pollo o verdura suave sin grasa, sin cebolla y servidas templadas.',
          keywords: 'sopa caldo fideos arroz semola'
        },
        {
          name: 'Sopas como primer plato',
          status: 'precaucion',
          detail: 'Tomar ración pequeña o hacerlas espesitas con proteína picada, para que el líquido no llene el estómago antes del segundo.',
          keywords: 'sopa primer plato liquido'
        },
        {
          name: 'Puré de judía verde',
          status: 'precaucion',
          detail: 'Solo si queda muy fino, bien colado y sin hebras.',
          keywords: 'pure judia verde alubia verde'
        },
        {
          name: 'Purés con cebolla, ajo, puerro, brócoli o coliflor',
          status: 'evitar',
          detail: 'Aunque estén triturados, los ingredientes flatulentos siguen provocando muchos gases y dolor. Evitar también exceso de nata o mantequilla.',
          keywords: 'pure cebolla ajo puerro brocoli coliflor nata'
        },
        {
          name: 'Caldos grasos o muy concentrados',
          status: 'evitar',
          detail: 'Caldos de huesos grasos, tocino, morcillo o pastillas muy concentradas: retrasan la digestión e irritan el estómago.',
          keywords: 'caldo graso cocido pastilla tocino huesos'
        },
        {
          name: 'Sopas muy calientes o de sobre procesado',
          status: 'evitar',
          detail: 'Las temperaturas extremas irritan la mucosa gástrica; los sobres suelen llevar cebolla/ajo en polvo y aditivos.',
          keywords: 'sopa caliente sobre instantanea'
        }
      ]
    },
    {
      id: 'legumbres',
      name: 'Legumbres',
      icon: '🫘',
      items: [
        {
          name: 'Lenteja roja pelada o puré pasado por el chino',
          status: 'precaucion',
          detail: 'Solo en días muy estables y en poca cantidad. Remojo largo, cocción muy completa, pasar por pasapurés o chino para quitar toda la piel, sin sofrito, sin cebolla y sin embutido.',
          keywords: 'lenteja roja pelada pure chino pasapures'
        },
        {
          name: 'Garbanzos, lentejas y alubias enteras',
          status: 'evitar',
          detail: 'Principal causa de gases y cólicos durante los episodios digestivos por sus oligosacáridos y su piel.',
          keywords: 'garbanzos lentejas alubias judias pintas blancas legumbres'
        },
        {
          name: 'Guisantes, habas y soja entera',
          status: 'evitar',
          detail: 'Alto potencial de fermentación y distensión abdominal.',
          keywords: 'guisantes habas soja edamame'
        },
        {
          name: 'Potajes y cocidos tradicionales',
          status: 'evitar',
          detail: 'Con chorizo, morcilla, tocino, cebolla o pimentón: combinan legumbres con grasa pesada e irritantes.',
          keywords: 'potaje cocido fabada chorizo morcilla tocino pimenton'
        }
      ]
    },
    {
      id: 'carnes',
      name: 'Carnes, aves y tofu',
      icon: '🍗',
      items: [
        {
          name: 'Pechuga de pollo y pechuga de pavo (sin piel)',
          status: 'recomendado',
          detail: 'Excelentes fuentes de proteína suave. Cocinarlas recién hechas y jugosas: hervidas, al vapor, en papillote, guisadas en caldo suave o plancha muy suave (sin resecar).',
          keywords: 'pollo pavo pechuga ave'
        },
        {
          name: 'Conejo tierno guisado suave',
          status: 'recomendado',
          detail: 'Carne blanca magra y muy fácil de digerir si se prepara sin sofrito ni vino.',
          keywords: 'conejo'
        },
        {
          name: 'Tofu sedoso o firme bien escurrido',
          status: 'recomendado',
          detail: 'Proteína vegetal muy suave, de fácil digestión y muy baja en gas (al escurrirse pierde los azúcares fermentables de la soja). Ideal en purés o salteado suave.',
          keywords: 'tofu soja proteina vegetal'
        },
        {
          name: 'Jamón cocido o pavo cocido (solo bien caliente)',
          status: 'precaucion',
          detail: 'Riesgo de Listeria en quimioterapia si se toma frío o al corte de charcutería (NCI/ACS/MSKCC). Usar solo envasado comercial y calentado hasta que humee (≥ 74 °C) antes de comer; mejor sustituir por pechuga de pollo o pavo recién cocinada en casa.',
          keywords: 'jamon cocido york pavo fiambre charcuteria listeria'
        },
        {
          name: 'Filetes de lomo y ternera a la plancha',
          status: 'precaucion',
          detail: 'Reservar para días buenos. Elegir cortes muy tiernos y magros (solomillo) o carne picada muy magra (albóndigas o hamburguesa casera suave al vapor/caldo). Evitar que queden secos o duros.',
          keywords: 'lomo ternera filete plancha solomillo albondigas carne picada cerdo'
        },
        {
          name: 'Carnes estofadas adaptadas (en crudo)',
          status: 'precaucion',
          detail: 'Poner carne magra + patata + zanahoria + caldo suave todo en crudo en la olla: sin sofrito de cebolla/ajo/pimiento, sin vino y desgrasando bien.',
          keywords: 'estofado guiso carne cocida'
        },
        {
          name: 'Estofados tradicionales',
          status: 'evitar',
          detail: 'Con sofrito de cebolla y ajo, vino, tomate ácido, especias o salsa grasa: disparan los gases, la pesadez y el ardor.',
          keywords: 'estofado tradicional sofrito vino salsa'
        },
        {
          name: 'Carnes rojas fibrosas o grasas',
          status: 'evitar',
          detail: 'Chuleta, costilla, cordero, entrecot: tardan mucho más en vaciarse del estómago.',
          keywords: 'chuleta costilla cordero entrecot carne roja grasa'
        },
        {
          name: 'Embutidos curados, fiambres fríos, patés y vísceras',
          status: 'evitar',
          detail: 'Chorizo, salchichón, fuet, bacon, salchichas sin calentar: exceso de grasa, sal y riesgo de Listeria si no se cocinan.',
          keywords: 'embutido chorizo salchichon fuet bacon salchichas pate visceras listeria'
        },
        {
          name: 'Carnes poco hechas o crudas',
          status: 'evitar',
          detail: 'Por seguridad alimentaria durante la quimioterapia, cocinar siempre completamente.',
          keywords: 'carne cruda poco hecha carpaccio tartar'
        }
      ]
    },
    {
      id: 'pescados-huevos',
      name: 'Pescados y huevos',
      icon: '🐟',
      items: [
        {
          name: 'Pescado blanco (la proteína más digestiva)',
          status: 'recomendado',
          detail: 'Merluza, lenguado, gallo, bacalao fresco, pescadilla, rape, lubina o dorada sin piel. Al vapor, horno suave o hervido. Produce mínimos gases.',
          keywords: 'pescado blanco merluza lenguado gallo bacalao pescadilla rape lubina dorada'
        },
        {
          name: 'Huevos bien cuajados',
          status: 'recomendado',
          detail: 'Tortilla francesa jugosa pero bien cuajada, huevo cocido, revuelto suave o escalfado bien hecho.',
          keywords: 'huevo huevos tortilla francesa cocido revuelto escalfado clara'
        },
        {
          name: 'Atún al natural en conserva',
          status: 'precaucion',
          detail: 'Bien escurrido y en poca cantidad (se tolera mejor que el atún en aceite).',
          keywords: 'atun natural lata conserva'
        },
        {
          name: 'Pescado azul suave (salmón, trucha)',
          status: 'precaucion',
          detail: 'Ración pequeña al horno o vapor, solo si no le repite ni produce pesadez.',
          keywords: 'salmon trucha pescado azul'
        },
        {
          name: 'Pescados grasos en salsa, escabeches y ahumados',
          status: 'evitar',
          detail: 'También salazones y conservas en aceite pesado: retrasan la digestión, repiten y los ahumados fríos implican riesgo de Listeria.',
          keywords: 'escabeche ahumado salazon conservas aceite sardina caballa'
        },
        {
          name: 'Marisco crudo o de difícil digestión',
          status: 'evitar',
          detail: 'Calamar o pulpo duros, y mejillones/almejas si hay riesgo de defensas bajas.',
          keywords: 'marisco calamar pulpo mejillon almeja gamba crudo'
        },
        {
          name: 'Huevo crudo o poco hecho',
          status: 'evitar',
          detail: 'Mayonesa casera, huevo frito graso o tortilla poco cuajada: riesgo digestivo y microbiológico en quimio.',
          keywords: 'huevo crudo frito mayonesa tortilla poco hecha'
        }
      ]
    },
    {
      id: 'lacteos',
      name: 'Lácteos y alternativas',
      icon: '🥛',
      items: [
        {
          name: 'Yogur natural sin lactosa',
          status: 'recomendado',
          detail: 'Siempre pasteurizado y sin azúcar añadido. La quimioterapia suele causar intolerancia temporal a la lactosa: probar 1–2 semanas sin lactosa. Sacarlo un rato antes de la nevera si hay sensibilidad al frío.',
          keywords: 'yogur natural sin lactosa'
        },
        {
          name: 'Yogur + proteínas natural (sin lactosa y sin edulcorantes)',
          status: 'recomendado',
          detail: 'Excelente aporte proteico en poco volumen para proteger la masa muscular; siempre pasteurizado, sin lactosa, sin inulina ni edulcorantes. Sacarlo un rato antes de la nevera para tomarlo templado.',
          keywords: 'yogur proteinas natural skyr griego sin lactosa yopro mercadona'
        },
        {
          name: 'Leche sin lactosa o bebida de almendra / arroz',
          status: 'recomendado',
          detail: 'Enriquecidas en calcio. Tomar siempre a temperatura ambiente o templada (muy bien toleradas y bajas en gas).',
          keywords: 'leche sin lactosa bebida almendra arroz'
        },
        {
          name: 'Leche en polvo sin lactosa (para enriquecer)',
          status: 'recomendado',
          detail: 'Según guías SEEN/ESPEN, añadir 1 cucharada a purés, cremas o yogures suma proteína y calorías sin llenar el estómago.',
          keywords: 'leche en polvo sin lactosa enriquecer calorias proteina'
        },
        {
          name: 'Queso fresco suave sin lactosa',
          status: 'recomendado',
          detail: 'Siempre pasteurizado y en tarrina individual industrial recién abierta (evitar quesos al corte o blandos con moho por riesgo de Listeria).',
          keywords: 'queso fresco burgos requeson sin lactosa pasteurizado'
        },
        {
          name: 'Queso fresco batido sin lactosa (natural, pasteurizado)',
          status: 'recomendado',
          detail: 'Muy rico en proteína, textura cremosa sin grumos y sin edulcorantes ni espesantes. Elegir siempre pasteurizado (tarrinas pequeñas o recién abierto por seguridad en quimio) y sacarlo antes de la nevera para tomarlo templado. Si lleva lactosa, probar primero la versión sin lactosa.',
          keywords: 'queso batido fresco 0% desnatado proteina mercadona pasteurizado'
        },
        {
          name: 'Bebida de soja o de avena',
          status: 'precaucion',
          detail: 'La bebida de soja de haba entera contiene GOS (como las legumbres) y suele dar gases; buscar solo las hechas con proteína aislada de soja. La de avena en mucha cantidad también puede fermentar.',
          keywords: 'bebida soja avena vegetal fodmap'
        },
        {
          name: 'Yogur natural normal (con lactosa)',
          status: 'precaucion',
          detail: 'Probar primero 1–2 semanas con yogur sin lactosa. Solo volver al normal si se comprueba que no le genera gases.',
          keywords: 'yogur normal lactosa'
        },
        {
          name: 'Yogur + proteínas con lactosa o de sabores',
          status: 'precaucion',
          detail: 'Suelen llevar lactosa, edulcorantes artificiales (sucralosa, acesulfamo K), fruta fermentable o fibra añadida (inulina/oligofructosa) que pueden provocar gases e hinchazón. Revisar la etiqueta y probar en poca cantidad.',
          keywords: 'yogur proteinas sabores yopro mercadona hacendado edulcorantes inulina'
        },
        {
          name: 'Natillas (caseras o comerciales sin lactosa)',
          status: 'precaucion',
          detail: 'Textura suave y calórica útil en dieta oncológica (SEEN/SEOM) para merienda, pero las tradicionales llevan lactosa y bastante azúcar (posibles gases o vaciamiento rápido tras cirugía). Priorizar sin lactosa o caseras con huevo bien cuajado, poco azúcar y servidas templadas; evitar sabor chocolate.',
          keywords: 'natillas flan postre lacteo'
        },
        {
          name: 'Natillas + proteínas',
          status: 'precaucion',
          detail: "Aportan mucha proteína en poco volumen, pero la mayoría llevan lactosa (salvo etiqueta 'Sin lactosa'), edulcorantes (sucralosa, acesulfamo K), espesantes como carragenanos (E-407) y a veces inulina, frecuentes causantes de gases y cólicos. Si se prueban: sabor vainilla, sin lactosa ni polialcoholes, medio vasito templado; evitar sabor chocolate.",
          keywords: 'natillas proteinas pudding mercadona hacendado yopro milbona carragenanos'
        },
        {
          name: 'Flan de huevo (sin lactosa o casero bien cuajado)',
          status: 'precaucion',
          detail: 'Textura suave con buena proteína y calorías (muy usado en dieta oncológica SEEN/SEOM), pero el comercial lleva lactosa y bastante azúcar/caramelo líquido (posibles gases o vaciamiento rápido tras cirugía). Priorizar sin lactosa o casero bien cuajado, retirar exceso de caramelo y tomarlo templado.',
          keywords: 'flan huevo vainilla postre lacteo caramelo'
        },
        {
          name: 'Arroz con leche (sin lactosa y suave)',
          status: 'precaucion',
          detail: 'El arroz blanco muy cocido es muy digestivo, pero el tradicional lleva leche entera con lactosa, mucho azúcar y a veces piel de cítricos/canela. Mejor sin lactosa, con arroz muy pasado, poco azúcar, sin cítricos ni exceso de canela y servido templado en ración moderada.',
          keywords: 'arroz con leche postre lacteo canela'
        },
        {
          name: 'Quesitos suaves en porciones',
          status: 'precaucion',
          detail: 'Sin lactosa si es posible; muy útiles para enriquecer purés en calorías y proteína.',
          keywords: 'quesito porciones enriquecer pure'
        },
        {
          name: 'Leche entera con lactosa',
          status: 'evitar',
          detail: 'Frecuente causante de gases, hinchazón y retortijones durante el tratamiento.',
          keywords: 'leche entera lactosa vaca'
        },
        {
          name: 'Nata, crema de leche, quesos curados y blandos con moho',
          status: 'evitar',
          detail: 'Brie, camembert, azul, curados muy grasos y mantequilla en exceso: ralentizan el vaciado gástrico y los blandos con moho conllevan riesgo de Listeria.',
          keywords: 'nata crema mantequilla queso curado azul brie camembert listeria'
        },
        {
          name: 'Lácteos sin pasteurizar o probióticos sin permiso',
          status: 'evitar',
          detail: 'Riesgo de infección si bajan las defensas. Consultar siempre al oncólogo antes de tomar suplementos probióticos.',
          keywords: 'sin pasteurizar leche cruda probioticos suplemento'
        }
      ]
    },
    {
      id: 'frutas',
      name: 'Frutas y frutos secos',
      icon: '🍎',
      items: [
        {
          name: 'Plátano amarillo en su punto',
          status: 'recomendado',
          detail: 'Ni verde (almidón resistente) ni demasiado pasado/negro (más fructanos que pueden dar gas). Bien masticado; suave y muy energético.',
          keywords: 'platano amarillo banana'
        },
        {
          name: 'Papaya madura (lavada y pelada)',
          status: 'recomendado',
          detail: 'Muy digestiva, baja en gas y rica en enzimas suaves. Tomar a temperatura ambiente.',
          keywords: 'papaya madura'
        },
        {
          name: 'Melón maduro (cantalupo o piel de sapo, pelado)',
          status: 'recomendado',
          detail: 'En ración moderada y a temperatura ambiente (no frío de nevera). Bajo en fermentación y refrescante.',
          keywords: 'melon cantalupo piel de sapo'
        },
        {
          name: 'Arándanos (lavados o en compota suave)',
          status: 'recomendado',
          detail: 'En poca cantidad, bien lavados y bajos en gas.',
          keywords: 'arandanos compota frutos rojos'
        },
        {
          name: 'Manzana asada, compota de manzana o pera cocida',
          status: 'precaucion',
          detail: 'Aunque cocidas son suaves para la mucosa, manzana y pera son ricas en fructosa y sorbitol (FODMAPs que no desaparecen al cocinar) y pueden dar gases en personas muy sensibles. Probar en poca cantidad.',
          keywords: 'manzana asada compota pera cocida fodmap sorbitol fructosa'
        },
        {
          name: 'Melocotón o pera en almíbar ligero',
          status: 'precaucion',
          detail: 'Bien escurridos (sin almíbar) y en poca cantidad por su contenido residual en fructosa/sorbitol.',
          keywords: 'melocoton pera almibar escurrido'
        },
        {
          name: 'Membrillo',
          status: 'precaucion',
          detail: 'Poca cantidad; los azúcares simples pueden empeorar gases o causar molestias si ha habido cirugía gástrica (síndrome de dumping).',
          keywords: 'membrillo dulce dumping'
        },
        {
          name: 'Crema de frutos secos 100 % suave',
          status: 'precaucion',
          detail: 'Ej. media cucharadita de crema lisa de almendra o cacahuete si hace falta subir calorías y se tolera bien la grasa.',
          keywords: 'crema almendra cacahuete frutos secos'
        },
        {
          name: 'Pomelo y zumo de pomelo',
          status: 'evitar',
          detail: 'Interfiere con enzimas hepáticas (CYP3A4) y puede alterar gravemente el metabolismo de varios fármacos de quimioterapia.',
          keywords: 'pomelo toronja zumo interaccion cyp3a4'
        },
        {
          name: 'Frutas crudas con piel o fermentables',
          status: 'evitar',
          detail: 'Manzana cruda, pera dura, sandía, cerezas, ciruelas, melocotón crudo, albaricoque, uvas, higos.',
          keywords: 'manzana cruda pera sandia cereza ciruela melocoton albaricoque uva higo'
        },
        {
          name: 'Cítricos y frutas ácidas',
          status: 'evitar',
          detail: 'Naranja, mandarina, limón, kiwi, piña, fresas: irritan la mucosa gástrica.',
          keywords: 'naranja mandarina limon kiwi pina fresa citrico acida'
        },
        {
          name: 'Pistachos (y anacardos)',
          status: 'evitar',
          detail: 'De los frutos secos más flatulentos incluso en raciones pequeñas (Universidad Monash): muy ricos en fructanos y GOS (los mismos azúcares fermentables que las legumbres), provocando gases intensos, hinchazón y dolor. Además, al ser enteros y grasos retrasan el vaciado gástrico.',
          keywords: 'pistachos anacardos frutos secos fodmap fructanos gos'
        },
        {
          name: 'Fruta verde, fruta desecada y frutos secos enteros',
          status: 'evitar',
          detail: 'Pasas, ciruelas pasas, nueces, almendras enteras: difíciles de digerir y muy fermentables.',
          keywords: 'fruta verde pasas orejones frutos secos nueces almendras'
        }
      ]
    },
    {
      id: 'bebidas-condimentos',
      name: 'Bebidas, grasas y condimentos',
      icon: '💧',
      items: [
        {
          name: 'Agua sin gas a temperatura ambiente',
          status: 'recomendado',
          detail: 'Beber a sorbos pequeños fuera de las comidas (30–60 min antes o después) para no dilatar el estómago.',
          keywords: 'agua sin gas temperatura ambiente'
        },
        {
          name: 'Aceite de oliva virgen extra',
          status: 'recomendado',
          detail: 'En crudo o cocción suave y en dosis moderada. Ayuda a sumar calorías saludables sin dar volumen.',
          keywords: 'aceite oliva virgen extra aove'
        },
        {
          name: 'Sal moderada, laurel, perejil o tomillo suaves',
          status: 'recomendado',
          detail: 'Aromatizan sin irritar (mejor usados en cocción y retirando hojas duras).',
          keywords: 'sal laurel perejil tomillo hierbas'
        },
        {
          name: 'Infusiones digestivas (manzanilla, melisa, jengibre, hinojo)',
          status: 'precaucion',
          detail: 'Consultar SIEMPRE antes con el oncólogo por posibles interacciones con la quimioterapia. Evitar 24–48 h antes y después de la sesión.',
          keywords: 'infusion manzanilla melisa jengibre hinojo poleo tila te'
        },
        {
          name: 'Tomate triturado suave y colado',
          status: 'precaucion',
          detail: 'Sin piel ni pepitas, sin acidez y en mínima cantidad solo si lo tolera bien.',
          keywords: 'tomate triturado salsa suave'
        },
        {
          name: 'Azúcar común (blanco o moreno) en poca cantidad',
          status: 'precaucion',
          detail: 'Mejor opción que la miel y los edulcorantes cuando hay gases: la sacarosa se absorbe bien y apenas produce gas en dosis pequeñas (½–1 cucharadita en yogur o natillas). Moderar si hay diabetes/corticoides o si hubo cirugía gástrica (síndrome de dumping).',
          keywords: 'azucar blanco moreno sacarosa endulzar'
        },
        {
          name: 'Miel comercial pasteurizada (máximo ½ cucharadita)',
          status: 'precaucion',
          detail: 'Aunque sea pasteurizada, la miel tiene exceso de fructosa libre (FODMAP) y suele provocar más gases que el azúcar común. Usar solo en cantidad mínima si se comprueba buena tolerancia; priorizar un poco de azúcar común o sirope de arce puro.',
          keywords: 'miel pasteurizada endulzar fructosa'
        },
        {
          name: 'Miel cruda sin pasteurizar',
          status: 'evitar',
          detail: 'Posible riesgo microbiológico durante periodos de defensas bajas (neutropenia). Si se usa miel, que sea comercial pasteurizada y en poca cantidad.',
          keywords: 'miel cruda sin pasteurizar'
        },
        {
          name: 'Bebidas con gas',
          status: 'evitar',
          detail: 'Refrescos, gaseosa, agua con gas, tónica, cerveza: meten gas directamente en el estómago.',
          keywords: 'refresco gaseosa agua con gas tonica cerveza cola'
        },
        {
          name: 'Alcohol, café fuerte, té cargado y energéticas',
          status: 'evitar',
          detail: 'Alcohol cero. La cafeína y excitantes irritan la mucosa gástrica.',
          keywords: 'alcohol vino cerveza cafe te energetica'
        },
        {
          name: 'Chocolate sólido (negro, con leche, blanco o "sin azúcar")',
          status: 'evitar',
          detail: "La manteca de cacao (grasa) y las metilxantinas (cafeína/teobromina) retrasan el vaciado gástrico, irritan el estómago y favorecen el reflujo. El chocolate con leche/blanco añade lactosa y azúcar, y el 'sin azúcar' suele llevar maltitol/sorbitol (gases intensos y diarrea). Solo en días sin dolor ni reflujo podría valorarse una onza mínima de chocolate negro puro sin polialcoholes.",
          keywords: 'chocolate solido tableta negro leche blanco cacao maltitol'
        },
        {
          name: 'Chocolate para beber (a la taza, cacao soluble, batidos)',
          status: 'evitar',
          detail: 'Combina cacao (irritante y reflujo), grasa, mucho azúcar y habitualmente leche con lactosa en una bebida espesa o muy dulce que resulta pesada y dispara gases, ardor y dolor (incluye chocolate a la taza, ColaCao, Nesquik y batidos comerciales).',
          keywords: 'chocolate beber taza cacao soluble colacao nesquik batido'
        },
        {
          name: 'Irritantes y salsas pesadas',
          status: 'evitar',
          detail: 'Tomate frito ácido, vinagre, picante, pimienta, pimentón, curry, mayonesa, alioli y bechamel pesada.',
          keywords: 'vinagre picante pimienta pimenton curry salsa mayonesa alioli bechamel tomate frito'
        },
        {
          name: 'Chicles y caramelos',
          status: 'evitar',
          detail: 'Hacen tragar aire constantemente (aerofagia) y suelen llevar edulcorantes que dan gases.',
          keywords: 'chicle caramelo aerofagia'
        }
      ]
    },
    {
      id: 'tecnicas',
      name: 'Técnicas de cocinado',
      icon: '🍳',
      items: [
        {
          name: 'Hervido, vapor, horno suave y papillote',
          status: 'recomendado',
          detail: 'Mantienen los alimentos tiernos y jugosos sin añadir grasas quemadas.',
          keywords: 'hervido vapor horno papillote cocido'
        },
        {
          name: 'Plancha muy suave (sin tostar ni resecar)',
          status: 'recomendado',
          detail: 'Con apenas unas gotas de aceite; retirar del fuego cuando esté bien hecha pero jugosa.',
          keywords: 'plancha suave'
        },
        {
          name: 'Comida y bebida templadas (cuidado si lleva oxaliplatino)',
          status: 'recomendado',
          detail: 'Ni hirviendo ni frías de nevera: reduce los espasmos gástricos y evita el dolor o espasmo de garganta si recibe oxaliplatino (FLOT/FOLFOX/CAPOX).',
          keywords: 'templada temperatura ambiente tibia oxaliplatino frio'
        },
        {
          name: 'Guisos y estofados en crudo',
          status: 'precaucion',
          detail: 'Sin sofreír cebolla ni ajo, con caldo suave y retirando la grasa fría de la superficie.',
          keywords: 'guiso estofado en crudo desgrasado'
        },
        {
          name: 'Fritos, rebozados, empanados y sofritos',
          status: 'evitar',
          detail: 'También asados muy grasos, barbacoas y ahumados: ralentizan el vaciado gástrico y generan gases y acidez.',
          keywords: 'frito rebozado empanado sofrito barbacoa ahumado asado graso'
        }
      ]
    }
  ],

  menuTips: [
    'Estrategia 7–10 días: empezad usando casi solo alimentos ✅ Recomendados (lácteos sin lactosa, sin legumbres, sin ensaladas ni fiambres fríos). Si los gases bajan, id probando los ⚠️ de uno en uno.',
    'Mejor un plato único moderado (con proteína incluida) que primero, segundo y postre seguidos. El yogur o la fruta quedan mejor para media mañana o merienda.',
    'Separar líquidos de sólidos: beber agua a sorbos pequeños a temperatura ambiente 30–60 minutos antes o después de comer, no durante la comida.',
    'Si está perdiendo peso, enriqueced los purés con clara de huevo pasteurizada bien cocinada, pollo/merluza triturados, leche en polvo sin lactosa o un chorrito de aceite de oliva virgen extra.'
  ],

  weeklyMenu: [
    {
      day: 'Lunes',
      nota: 'Día muy suave con pescado blanco, pollo jugoso y fruta baja en gas.',
      meals: [
        { type: 'Desayuno', text: 'Leche sin lactosa templada (o bebida de almendra/arroz) + 2–3 biscotes de pan blanco tostado con un hilo de aceite de oliva y huevo cocido picado.' },
        { type: 'Media mañana', text: '1 yogur natural sin lactosa (templado) + medio plátano amarillo en su punto bien masticado.' },
        { type: 'Comida', text: 'Puré suave de patata, zanahoria y calabacín pelado (enriquecido con clara pasteurizada) + lomo de merluza al vapor o al horno suave con aceite de oliva.' },
        { type: 'Merienda', text: 'Papaya madura pelada a temperatura ambiente + queso fresco pasteurizado sin lactosa (tarrina individual recién abierta).' },
        { type: 'Cena', text: 'Sopa templada de fideos finos en caldo de pollo desgrasado con pechuga de pollo desmenuzada y medio huevo cocido picado.' },
        { type: 'Recena', text: '1 yogur natural sin lactosa (o medio vaso de leche sin lactosa templada si hay apetito).' }
      ]
    },
    {
      day: 'Martes',
      nota: 'Pasta blanca bien cocida con proteína suave; sin sofritos ni fiambres fríos.',
      meals: [
        { type: 'Desayuno', text: 'Leche sin lactosa o bebida de arroz templada + tortilla francesa de 1 huevo bien cuajada + 2 biscotes.' },
        { type: 'Media mañana', text: 'Ración moderada de melón maduro a temperatura ambiente (no frío de nevera).' },
        { type: 'Comida', text: 'Pasta blanca bien cocida (blandita) con daditos de pechuga de pollo guisados en caldo suave (sin cebolla ni ajo) y un hilo de aceite de oliva.' },
        { type: 'Merienda', text: '1 yogur natural sin lactosa + 2 galletas sencillas tipo María (si se toleran).' },
        { type: 'Cena', text: 'Judía verde tierna sin hebras muy bien cocida con patata + filete de lenguado o gallo al papillote.' },
        { type: 'Recena', text: 'Medio vaso de leche sin lactosa templada o un trocito de queso fresco pasteurizado.' }
      ]
    },
    {
      day: 'Miércoles',
      nota: 'Base suave de calabacín y patata. (Evitamos borraja por precaución hepática salvo autorización expresa del oncólogo).',
      meals: [
        { type: 'Desayuno', text: 'Leche sin lactosa templada + pan blanco tostado con aceite de oliva y tiras de pechuga de pavo recién cocinada en casa.' },
        { type: 'Media mañana', text: 'Plátano amarillo en su punto pequeño + 1 yogur natural sin lactosa.' },
        { type: 'Comida', text: 'Crema fina de calabaza y patata (enriquecida con un quesito suave sin lactosa o leche en polvo sin lactosa) + pechuga de pavo jugosa a la plancha suave.' },
        { type: 'Merienda', text: 'Arándanos bien lavados en compota suave templada (o poca manzana asada solo si se tolera bien) + 1 biscote.' },
        { type: 'Cena', text: 'Calabacín pelado y patata bien cocidos con un hilo de aceite de oliva + tortilla francesa de 2 huevos bien cuajada.' },
        { type: 'Recena', text: '1 yogur natural sin lactosa templado (sacado un rato antes de la nevera).' }
      ]
    },
    {
      day: 'Jueves',
      nota: 'Arroz blanco suave y estofado ligero cocinado en crudo (sin sofrito ni vino).',
      meals: [
        { type: 'Desayuno', text: 'Leche sin lactosa templada + 2–3 biscotes con queso fresco pasteurizado sin lactosa (y una puntita de membrillo si se tolera bien).' },
        { type: 'Media mañana', text: 'Papaya madura pelada a temperatura ambiente.' },
        { type: 'Comida', text: 'Estofado adaptado en crudo: trocitos muy tiernos de ternera magra o pavo con patata y zanahoria en caldo suave desgrasado (sin cebolla, ajo ni vino).' },
        { type: 'Merienda', text: '1 yogur natural sin lactosa + 2 biscotes con aceite de oliva y tortilla fina o pavo cocinado en casa.' },
        { type: 'Cena', text: 'Arroz blanco caldoso suave con pescadilla o bacalao fresco desmenuzado y zanahoria muy cocida.' },
        { type: 'Recena', text: 'Medio vaso de leche sin lactosa templada.' }
      ]
    },
    {
      day: 'Viernes',
      nota: 'Pescado blanco y puré de fácil vaciado gástrico.',
      meals: [
        { type: 'Desayuno', text: 'Bebida de almendra o leche sin lactosa templada + huevo cocido picado sobre pan blanco tostado con unas gotas de aceite.' },
        { type: 'Media mañana', text: '1 yogur natural sin lactosa + medio plátano amarillo en su punto.' },
        { type: 'Comida', text: 'Puré suave de patata y zanahoria + rape o lubina al horno suave (sin piel ni espinas) con unas puntas de espárrago blanco.' },
        { type: 'Merienda', text: 'Compota suave de arándanos o melón maduro templado con 1–2 biscotes.' },
        { type: 'Cena', text: 'Sopa templada de sémola en caldo suave desgrasado + albóndigas caseras de pollo o pavo hechas al vapor o en caldo.' },
        { type: 'Recena', text: '1 yogur natural sin lactosa.' }
      ]
    },
    {
      day: 'Sábado',
      nota: 'Día bueno: posible medallón tierno de solomillo o tofu suave como alternativa vegetal muy ligera.',
      meals: [
        { type: 'Desayuno', text: 'Leche sin lactosa templada + pan blanco tostado con un hilo de aceite y pechuga de pollo desmenuzada tibia.' },
        { type: 'Media mañana', text: 'Papaya madura pelada + queso fresco pasteurizado sin lactosa.' },
        { type: 'Comida', text: 'Judía verde tierna con patata cocida (opcional: probar poca hoja tierna de acelga sin penca) + medallón pequeño y jugoso de solomillo tierno o pollo.' },
        { type: 'Merienda', text: '1 yogur natural sin lactosa + medio plátano amarillo en su punto.' },
        { type: 'Cena', text: 'Pasta blanca fina (maravilla o fideo) cocida en caldo suave con daditos de tofu firme escurrido o pollo y calabacín pelado muy tierno.' },
        { type: 'Recena', text: 'Medio vaso de leche sin lactosa o bebida de almendra templada.' }
      ]
    },
    {
      day: 'Domingo',
      nota: 'Día tranquilo de platos únicos templados. Solo si lleva días sin gases se puede probar 2 cucharadas de puré de lenteja roja pelada.',
      meals: [
        { type: 'Desayuno', text: 'Leche sin lactosa templada + tortilla francesa de 1 huevo bien cuajada + 2 biscotes.' },
        { type: 'Media mañana', text: 'Plátano amarillo en su punto bien masticado.' },
        { type: 'Comida', text: 'Arroz blanco bien cocido con conejo tierno o pechuga de pollo guisado en crudo con zanahoria y caldo suave desgrasado.' },
        { type: 'Merienda', text: 'Ración moderada de melón maduro a temperatura ambiente + 1 yogur natural sin lactosa.' },
        { type: 'Cena', text: 'Puré fino de calabacín pelado, patata y zanahoria enriquecido con 1 huevo cocido + merluza o dorada al vapor.' },
        { type: 'Recena', text: '1 yogur natural sin lactosa (o infusión suave SOLO si el oncólogo la ha autorizado).' }
      ]
    }
  ],

  habits: [
    {
      id: 'comidas-pequenas',
      icon: '🍽️',
      title: '5 a 6 comidas pequeñas al día',
      summary: 'Evitar el formato de primero, segundo y postre todo seguido.',
      details: 'El estómago sensible procesa mucho mejor cantidades pequeñas. Es preferible un plato único moderado (con proteína incluida) y dejar el yogur o la fruta para media mañana o la merienda.',
      checkLabel: 'He hecho tomas pequeñas y repartidas'
    },
    {
      id: 'separar-liquidos',
      icon: '💧',
      title: 'Separar los líquidos de las comidas',
      summary: 'Beber agua 30–60 minutos antes o después, no durante.',
      details: 'Tomar mucha agua o caldo líquido junto con la comida dilata el estómago, genera gases/pesadez y quita sitio a los alimentos con proteína y calorías.',
      checkLabel: 'He bebido a sorbos fuera de las comidas'
    },
    {
      id: 'evitar-aerofagia',
      icon: '😮‍💨',
      title: 'Comer despacio y evitar tragar aire',
      summary: 'Masticar bien, sin pajitas ni chicles.',
      details: 'Hablar poco mientras se mastica, posar los cubiertos entre bocados y evitar pajitas, chicles o caramelos reduce directamente la cantidad de aire tragado (aerofagia).',
      checkLabel: 'He comido despacio y sin tragar aire'
    },
    {
      id: 'temperatura-templada',
      icon: '🌡️',
      title: 'Comida y bebida siempre templadas',
      summary: 'Clave por gases y si lleva oxaliplatino (FLOT/FOLFOX/CAPOX).',
      details: 'Las temperaturas extremas irritan la mucosa gástrica. Además, si recibe oxaliplatino, tomar alimentos o bebidas frías de nevera puede causar dolor o espasmo transitorio de garganta. Sacar yogur y fruta un rato antes.',
      checkLabel: 'He tomado los alimentos templados'
    },
    {
      id: 'no-tumbarse',
      icon: '🪑',
      title: 'No tumbarse tras comer',
      summary: 'Esperar sentada o semincorporada 30–60 minutos.',
      details: 'Mantener el tronco erguido tras la comida facilita el vaciado gástrico y evita el reflujo. Un paseo muy suave por casa ayuda a movilizar los gases.',
      checkLabel: 'He esperado sentada o paseado suave tras comer'
    },
    {
      id: 'priorizar-proteina',
      icon: '💪',
      title: 'Proteína, calorías y no restringir de más',
      summary: 'Pedir valoración precoz de suplementos si baja de peso (ESPEN).',
      details: 'Enriquecer purés con clara pasteurizada cocinada, pollo/merluza triturados, leche en polvo sin lactosa o aceite de oliva. No mantener restricciones innecesarias a largo plazo; si come poco o pierde peso, pedir al oncólogo suplementos nutricionales orales (SNO sin lactosa).',
      checkLabel: 'He incluido proteína en las comidas principales'
    },
    {
      id: 'infusiones-probioticos',
      icon: '🌿',
      title: 'Sin pomelo, hierbas ni probióticos por libre',
      summary: 'Consultar siempre antes con el oncólogo.',
      details: 'Evitar pomelo (altera enzimas CYP3A4), infusiones sin permiso (manzanilla, hinojo, jengibre o borraja 24–48 h antes y después del ciclo) y suplementos probióticos por riesgo de infección.',
      checkLabel: 'Sin pomelo, hierbas ni suplementos no autorizados'
    },
    {
      id: 'seguridad-alimentaria',
      icon: '🧼',
      title: 'Seguridad alimentaria en quimioterapia',
      summary: 'Evitar fiambres fríos, brotes crudos y miel/lácteos sin pasteurizar.',
      details: 'Cocinar completamente huevos, carnes y pescados; evitar embutidos o fiambres fríos salvo calentados hasta humear (≥ 74 °C) por riesgo de Listeria; usar lácteos pasteurizados en envase individual y pelar/lavar bien la fruta.',
      checkLabel: 'Todo bien cocinado, lavado y pasteurizado'
    }
  ],

  warningSigns: [
    'Dolor abdominal intenso, agudo o sensación de abdomen muy duro o tenso.',
    'Imposibilidad de expulsar gases acompañada de gran hinchazón o estreñimiento severo prolongado.',
    'Vómitos persistentes o incapacidad de tolerar líquidos durante más de 24 horas.',
    'Fiebre (≥ 38 °C) o escalofríos.',
    'Pérdida rápida de peso o debilidad marcada por no poder comer lo suficiente.'
  ],

  diaryConfig: {
    mealTypes: [
      'Desayuno',
      'Media mañana',
      'Comida',
      'Merienda',
      'Cena',
      'Recena',
      'Otro'
    ],
    symptomTags: [
      'Gases',
      'Hinchazón',
      'Dolor de estómago',
      'Pesadez',
      'Ardor / reflujo',
      'Náuseas',
      'Estreñimiento',
      'Diarrea',
      'Todo bien'
    ],
    quickFoods: [
      'Pasta blanca',
      'Arroz blanco',
      'Patata cocida',
      'Judía verde',
      'Calabacín cocido',
      'Puré suave',
      'Sopa de fideos',
      'Pechuga de pollo',
      'Pechuga de pavo',
      'Merluza / pescado blanco',
      'Tofu suave',
      'Tortilla francesa',
      'Huevo cocido',
      'Yogur sin lactosa',
      'Plátano en su punto',
      'Papaya / melón'
    ]
  }
};

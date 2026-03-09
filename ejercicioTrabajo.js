let colegio={
    nombre:"Colegio San Marcos",
    profesor:"Carlos Ramirez",

    estudiantes:[
        {
            nombre:"Juan",
            edad:18,
            materias:[
                {nombre:"Matematicas",nota:4.5},
                {nombre:"Programacion",nota:4.0}
            ]
        },
        {
            nombre:"Maria",
            edad:19,
            materias:[
                {nombre:"Matematicas",nota:3.8},
                {nombre:"Programacion",nota:4.2}
            ]
        },
        {
            nombre:"Carlos",
            edad:20,
            materias:[
                {nombre:"Matematicas",nota:4.7},
                {nombre:"Programacion",nota:3.9}
            ]
        },
        {
            nombre:"Ana",
            edad:18,
            materias:[
                {nombre:"Matematicas",nota:4.1},
                {nombre:"Programacion",nota:4.6}
            ]
        },
        {
            nombre:"Luis",
            edad:21,
            materias:[
                {nombre:"Matematicas",nota:3.5},
                {nombre:"Programacion",nota:4.0}
            ]
        }
    ]
};

colegio.estudiantes.forEach((e)=>{

    let suma=0;

    e.materias.forEach((m)=>{
        suma=suma+m.nota;
    });

    let promedio=suma/e.materias.length;

    console.log("Colegio:",colegio.nombre);
    console.log("Profesor:",colegio.profesor);
    console.log("Estudiante:",e.nombre);
    console.log("Promedio:",promedio);
});

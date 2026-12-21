import taller1 from '../assets/taller/taller1.webp';
import taller2 from '../assets/taller/taller2.webp';
import taller3 from '../assets/taller/taller3.webp';
import taller4 from '../assets/taller/taller4.webp';
import taller5 from '../assets/taller/taller5.webp';

export const infoNosotros = {
    quienesSomos: {
        badge: 'Quiénes somos',
        titulo: 'Un taller dedicado a dar forma a tus ideas',
        descripcion:
            'En Dream Maker combinamos precisión de corte y grabado láser con trabajo artesanal para crear piezas personalizadas, letras 3D y letras gigantes que hacen destacar celebraciones, regalos y negocios.',
        imagen: taller1,
        alt: 'Vista general del taller Dream Maker',
    },
    pilares: [
        {
            id: 'pil-01',
            badge: 'Taller y maquinaria',
            titulo: 'Equipo de corte y grabado láser',
            descripcion:
                'Contamos con equipo láser calibrado para lograr trazos nítidos, grabados definidos y cortes limpios tanto en piezas individuales como en producciones por lote.',
            puntos: [
                'Trazos detallados y repetibilidad',
                'Preparación cuidada de cada archivo',
                'Montaje y mantenimiento constante',
            ],
        },
        {
            id: 'pil-02',
            badge: 'Calidad y materiales',
            titulo: 'Selección de maderas, acrílicos y acabados',
            descripcion:
                'Elegimos materiales resistentes y estéticos según el uso final de cada pieza: interiores, exteriores temporales, eventos o regalos especiales.',
            puntos: [
                'Maderas como MDF, pino y maderas finas',
                'Opciones en acrílico y acabados cuidados',
                'Revisión previa de bordes y detalles',
            ],
        },
    ],
    casosReales: [
        {
            id: 'caso-01',
            categoria: 'Grabado en madera',
            titulo: 'Piezas grabadas para negocio y detalle',
            descripcion:
                'Grabado personalizado con logotipos, nombres y acabados cálidos listos para exhibir o regalar.',
            imagen: taller2,
            alt: 'Piezas grabadas en madera para negocio y detalle',
        },
        {
            id: 'caso-02',
            categoria: 'Renta y eventos',
            titulo: 'Letras gigantes en montaje real',
            descripcion:
                'Letras de gran formato instaladas para celebraciones sociales y puntos de foto memorables.',
            imagen: taller3,
            alt: 'Letras gigantes instaladas en montaje real',
        },
        {
            id: 'caso-03',
            categoria: 'Proyectos especiales',
            titulo: 'Señalética y trofeos a medida',
            descripcion:
                'Diseños por encargo con corte preciso y ensamble limpio para marcas y reconocimientos.',
            imagen: taller4,
            alt: 'Señalética y trofeos fabricados a medida',
        },
        {
            id: 'caso-04',
            categoria: 'Producción del taller',
            titulo: 'Acabados y entregas recientes',
            descripcion:
                'Revisión final de piezas y preparación de pedidos listos para entrega o instalación.',
            imagen: taller5,
            alt: 'Acabados y entregas recientes del taller Dream Maker',
        },
    ],
};
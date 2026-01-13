export interface Topic {
    id: string;
    name: string;
    words: string[];
}

export const TOPICS: Topic[] = [
    {
        id: 'animals',
        name: 'Animales',
        words: [
            'León', 'Elefante', 'Jirafa', 'Mono', 'Tigre', 'Oso', 'Cebra', 'Pingüino', 'Delfín', 'Águila',
            'Perro', 'Gato', 'Ratón', 'Caballo', 'Ballena', 'Tiburón', 'Lobo', 'Zorro', 'Conejo', 'Tortuga',
            'Cocodrilo', 'Serpiente', 'Murciélago', 'Búho', 'Canguro', 'Koala', 'Panda', 'Hipopótamo', 'Rinoceronte', 'Gorila'
        ]
    },
    {
        id: 'food',
        name: 'Comida',
        words: [
            'Pizza', 'Hamburguesa', 'Sushi', 'Tacos', 'Ensalada', 'Helado', 'Pasta', 'Pollo', 'Manzana', 'Pan',
            'Chocolate', 'Queso', 'Arroz', 'Huevo', 'Pescado', 'Carne', 'Sopa', 'Sandwich', 'Fruta', 'Verdura',
            'Galletitas', 'Torta', 'Papas Fritas', 'Café', 'Té', 'Jugo', 'Leche', 'Yogur', 'Cereal', 'Miel'
        ]
    },
    {
        id: 'countries',
        name: 'Países',
        words: [
            'Argentina', 'Brasil', 'España', 'Francia', 'Italia', 'Estados Unidos', 'Japón', 'China', 'México', 'Alemania',
            'Rusia', 'Inglaterra', 'Canadá', 'Australia', 'India', 'Egipto', 'Sudáfrica', 'Colombia', 'Chile', 'Perú',
            'Uruguay', 'Portugal', 'Holanda', 'Suez', 'Corea del Sur', 'Turquía', 'Grecia', 'Noruega', 'Suecia', 'Suiza'
        ]
    },
    {
        id: 'jobs',
        name: 'Trabajos y Profesiones',
        words: [
            'Médico', 'Maestro', 'Ingeniero', 'Policía', 'Bombero', 'Abogado', 'Cocinero', 'Artista', 'Futbolista', 'Astronauta',
            'Carpintero', 'Mecánico', 'Electricista', 'Plomero', 'Jardinero', 'Peluquero', 'Dentista', 'Veterinario', 'Piloto', 'Azafata',
            'Periodista', 'Fotógrafo', 'Músico', 'Actor', 'Escritor', 'Científico', 'Arquitecto', 'Programador', 'Psicólogo', 'Enfermero'
        ]
    },
    {
        id: 'sports',
        name: 'Deportes',
        words: [
            'Fútbol', 'Basquet', 'Tenis', 'Rugby', 'Natación', 'Voley', 'Golf', 'Boxeo', 'Atletismo', 'Hockey',
            'Béisbol', 'Ciclismo', 'Automovilismo', 'Surf', 'Ski', 'Snowboard', 'Karate', 'Judo', 'Gimnasia', 'Handball',
            'Ping Pong', 'Badminton', 'Escalada', 'Patinaje', 'Remo', 'Tiro al Arco', 'Esgrima', 'Pesca', 'Buceo', 'Paracaidismo'
        ]
    },
    {
        id: 'daily_life',
        name: 'Vida Cotidiana',
        words: [
            'Dormir', 'Despertar', 'Desayunar', 'Ducharse', 'Trabajar', 'Estudiar', 'Cocinar', 'Limpiar', 'Comprar', 'Leer',
            'Caminar', 'Correr', 'Manejar', 'Viajar', 'Hablar', 'Escuchar', 'Mirar', 'Escribir', 'Jugar', 'Bailar',
            'Cantar', 'Reír', 'Llorar', 'Amar', 'Odiar', 'Besar', 'Abrazar', 'Pelear', 'Discutir', 'Soñar'
        ]
    },
    {
        id: 'anime',
        name: 'Anime',
        words: [
            'Goku', 'Naruto', 'Luffy', 'Pikachu', 'Sailor Moon', 'Vegeta', 'Sasuke', 'Zoro', 'Eren Yeager', 'Tanjiro',
            'Nezuko', 'Deku', 'All Might', 'Saitama', 'Totoro', 'Spirited Away', 'Dragon Ball', 'One Piece', 'Attack on Titan', 'Demon Slayer',
            'My Hero Academia', 'Death Note', 'Fullmetal Alchemist', 'Evangelion', 'Tokyo Ghoul', 'Hunter x Hunter', 'Bleach', 'Fairy Tail', 'JoJo', 'Pokemon'
        ]
    },
    {
        id: 'movies_tv',
        name: 'Cine y TV',
        words: [
            'Harry Potter', 'Star Wars', 'Avengers', 'Titanic', 'Avatar', 'Batman', 'Spiderman', 'Superman', 'Joker', 'Iron Man',
            'Thor', 'Hulk', 'Capitán América', 'Wonder Woman', 'Flash', 'Matrix', 'El Señor de los Anillos', 'Piratas del Caribe', 'Jurassic Park', 'Toy Story',
            'El Rey León', 'Frozen', 'Shrek', 'Minions', 'Friends', 'Game of Thrones', 'Breaking Bad', 'Stranger Things', 'The Walking Dead', 'La Casa de Papel'
        ]
    },
    {
        id: 'health',
        name: 'Cuerpo y Salud',
        words: [
            'Cabeza', 'Mano', 'Pie', 'Brazo', 'Pierna', 'Ojo', 'Nariz', 'Boca', 'Oreja', 'Pelo',
            'Corazón', 'Pulmón', 'Estómago', 'Hueso', 'Sangre', 'Diente', 'Lengua', 'Dedo', 'Uña', 'Piel',
            'Doctor', 'Hospital', 'Medicina', 'Farmacia', 'Ambulancia', 'Dolor', 'Fiebre', 'Gripe', 'Tos', 'Salud'
        ]
    },
    {
        id: 'school',
        name: 'Escuela',
        words: [
            'Lápiz', 'Cuaderno', 'Libro', 'Mochila', 'Pizarrón', 'Tiza', 'Borrador', 'Regla', 'Tijera', 'Pegamento',
            'Maestra', 'Alumno', 'Examen', 'Tarea', 'Recreo', 'Aula', 'Escuela', 'Colegio', 'Universidad', 'Estudiar',
            'Matemáticas', 'Lengua', 'Historia', 'Geografía', 'Ciencias', 'Inglés', 'Arte', 'Música', 'Educación Física', 'Computación'
        ]
    },
    {
        id: 'fantasy',
        name: 'Fantasía',
        words: [
            'Dragón', 'Unicornio', 'Hada', 'Mago', 'Bruja', 'Duende', 'Vampiro', 'Hombre Lobo', 'Fantasma', 'Sirena',
            'Monstruo', 'Ogro', 'Enano', 'Elfo', 'Gigante', 'Castillo', 'Espada', 'Escudo', 'Poción', 'Hechizo',
            'Varita Mágica', 'Tesoro', 'Princesa', 'Príncipe', 'Rey', 'Reina', 'Caballero', 'Reino', 'Magia', 'Leyenda'
        ]
    },
    {
        id: 'celebrities',
        name: 'Gente Famosa',
        words: [
            'Messi', 'Ronaldo', 'Shakira', 'Brad Pitt', 'Angelina Jolie', 'Tom Cruise', 'Will Smith', 'Leonardo DiCaprio', 'Johnny Depp', 'Beyoncé',
            'Taylor Swift', 'Justin Bieber', 'Selena Gomez', 'Ariana Grande', 'Kim Kardashian', 'Kylie Jenner', 'Elon Musk', 'Bill Gates', 'Mark Zuckerberg', 'Donald Trump',
            'Barack Obama', 'Papa Francisco', 'Maradona', 'Pelé', 'Michael Jordan', 'LeBron James', 'Serena Williams', 'Roger Federer', 'Rafael Nadal', 'Novak Djokovic'
        ]
    },
    {
        id: 'videogames',
        name: 'Videojuegos',
        words: [
            'Mario Bros', 'Sonic', 'Minecraft', 'Fortnite', 'Roblox', 'GTA', 'Call of Duty', 'FIFA', 'League of Legends', 'Among Us',
            'Zelda', 'Pokemon', 'Clash Royale', 'Brawl Stars', 'Free Fire', 'Counter Strike', 'Valorant', 'Overwatch', 'Tetris', 'Pacman',
            'PlayStation', 'Xbox', 'Nintendo', 'PC Gamer', 'Joystick', 'Teclado', 'Mouse', 'Auriculares', 'Streamer', 'Youtuber'
        ]
    },
    {
        id: 'brands',
        name: 'Marcas Famosas',
        words: [
            'Coca Cola', 'Pepsi', 'McDonalds', 'Burger King', 'KFC', 'Starbucks', 'Nike', 'Adidas', 'Puma', 'Reebok',
            'Apple', 'Samsung', 'Sony', 'Microsoft', 'Google', 'Amazon', 'Facebook', 'Instagram', 'Twitter', 'TikTok',
            'Netflix', 'Spotify', 'Disney', 'Lego', 'Barbie', 'Hot Wheels', 'Marvel', 'DC', 'Toyota', 'Ford'
        ]
    },
    {
        id: 'fashion',
        name: 'Moda y Ropa',
        words: [
            'Remera', 'Pantalón', 'Camisa', 'Vestido', 'Pollera', 'Short', 'Buzo', 'Campera', 'Zapatillas', 'Zapatos',
            'Botas', 'Sandalias', 'Medias', 'Ropa Interior', 'Gorro', 'Sombrero', 'Bufanda', 'Guantes', 'Cinturón', 'Anteojos',
            'Reloj', 'Anillo', 'Collar', 'Aros', 'Pulsera', 'Cartera', 'Mochila', 'Valija', 'Traje', 'Corbata'
        ]
    },
    {
        id: 'music',
        name: 'Música',
        words: [
            'Guitarra', 'Piano', 'Batería', 'Bajo', 'Violín', 'Micrófono', 'Canción', 'Cantante', 'Banda', 'Recital',
            'Rock', 'Pop', 'Reggaeton', 'Hip Hop', 'Rap', 'Electrónica', 'Jazz', 'Clásica', 'Cumbia', 'Salsa',
            'Tango', 'Folklore', 'Metal', 'Punk', 'Indie', 'K-Pop', 'Trap', 'DJ', 'Auriculares', 'Parlante'
        ]
    },
    {
        id: 'adults',
        name: 'Para Adultos',
        words: [
            'Cerveza', 'Vino', 'Fernet', 'Vodka', 'Whisky', 'Tequila', 'Ron', 'Champagne', 'Licor', 'Trago',
            'Bar', 'Boliche', 'Fiesta', 'Resaca', 'Cigarrillo', 'Tabaco', 'Casino', 'Apuesta', 'Dinero', 'Deudas',
            'Trabajo', 'Jefe', 'Sueldo', 'Impuestos', 'Alquiler', 'Hipoteca', 'Divorcio', 'Casamiento', 'Hijos', 'Suegra'
        ]
    },
    {
        id: 'characters',
        name: 'Personajes',
        words: [
            'Mickey Mouse', 'Pato Donald', 'Goofy', 'Snoopy', 'Garfield', 'Bob Esponja', 'Patricio', 'Homero Simpson', 'Bart Simpson', 'Lisa Simpson',
            'Marge Simpson', 'Maggie Simpson', 'Bugs Bunny', 'Pato Lucas', 'Tom y Jerry', 'Scooby Doo', 'Shaggy', 'Popeye', 'Olivia', 'Picapiedra',
            'Supersónicos', 'Pantera Rosa', 'Coyote', 'Correcaminos', 'Piolín', 'Silvestre', 'Gallo Claudio', 'Taz', 'Winnie Pooh', 'Tigger'
        ]
    },
    {
        id: 'tech',
        name: 'Tecnología',
        words: [
            'Celular', 'Computadora', 'Tablet', 'Televisor', 'Reloj Inteligente', 'Robot', 'Drone', 'Internet', 'Wifi', 'Bluetooth',
            'App', 'Redes Sociales', 'E-mail', 'Chat', 'Videoollamada', 'Cámara', 'Foto', 'Video', 'Audio', 'Archivo',
            'Virus', 'Hacker', 'Contraseña', 'Batería', 'Cargador', 'Cable', 'Pantalla', 'Teclado', 'Mouse', 'Impresora'
        ]
    },
    {
        id: 'transport',
        name: 'Transportes',
        words: [
            'Auto', 'Camioneta', 'Camión', 'Colectivo', 'Micro', 'Tren', 'Subte', 'Avión', 'Helicóptero', 'Barco',
            'Lancha', 'Crucero', 'Moto', 'Bicicleta', 'Monopatín', 'Patines', 'Skate', 'Taxi', 'Uber', 'Remis',
            'Ambulancia', 'Patrullero', 'Bomberos', 'Grúa', 'Tractor', 'Avioneta', 'Globo', 'Cohete', 'Submarino', 'Teleférico'
        ]
    },
    {
        id: 'summer',
        name: 'Verano',
        words: [
            'Playa', 'Arena', 'Mar', 'Olas', 'Sol', 'Calor', 'Pileta', 'Malla', 'Bikini', 'Short',
            'Ojotas', 'Anteojos de Sol', 'Gorra', 'Sombrilla', 'Reposera', 'Protector Solar', 'Bronceador', 'Helado', 'Jugo', 'Agua',
            'Vacaciones', 'Viaje', 'Hotel', 'Camping', 'Carpa', 'Fuego', 'Asado', 'Amigos', 'Familia', 'Diversión'
        ]
    }
];

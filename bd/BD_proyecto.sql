--   Script de Base de Datos - Proyecto de Programacion avanzada
--   Grupo: Tinteros
--   Integrantes: Nicolas Rubiano, Angel Castillo y Yonatan Ruiz
--   Materia: Programacion Avanzada
--   Universidad: Jorge Tadeo Lozano

-- ============================================

-- Creacion de las tablas de las entidades:

CREATE TABLE Dolls (
    id_doll SERIAL PRIMARY KEY,             
    nombre VARCHAR(100) NOT NULL,           
    edad INT CHECK (edad >= 0),             
    estado BOOLEAN NOT NULL,                
    cartas_escritas INT DEFAULT 0           
);

CREATE TABLE Clientes (
    id_cliente SERIAL PRIMARY KEY,          
    nombre VARCHAR(100) NOT NULL,           
    ciudad VARCHAR(100) NOT NULL,           
    motivo TEXT NOT NULL,                   
    contacto VARCHAR(100) NOT NULL          
);

CREATE TABLE Cartas (
    id_carta SERIAL PRIMARY KEY,           
    id_cliente INT NOT NULL,                
    id_doll INT,                            
    fecha DATE NOT NULL DEFAULT CURRENT_DATE, 
    estado VARCHAR(20) NOT NULL CHECK (estado IN ('borrador', 'revisado', 'enviado', 'archivado')),
    contenido TEXT NOT NULL, 

    -- Creacion de las llaves foraneas:
    
    CONSTRAINT fk_cliente FOREIGN KEY (id_cliente)
        REFERENCES Clientes(id_cliente) ON DELETE CASCADE,  -- Si se borra un cliente, se borran sus cartas

    CONSTRAINT fk_doll FOREIGN KEY (id_doll)
        REFERENCES Dolls(id_doll) ON DELETE SET NULL        -- Si se elimina la Doll, la carta queda sin Doll asignada
);

-- ============================================

CREATE OR REPLACE FUNCTION validar_cartas_doll()
RETURNS TRIGGER AS $$
BEGIN
    IF (NEW.id_doll IS NOT NULL) THEN
        -- Contamos cuantas cartas tiene esta Doll en proceso
        IF (SELECT COUNT(*) 
            FROM Cartas 
            WHERE id_doll = NEW.id_doll
              AND estado IN ('borrador','revisado')) >= 5 THEN
            RAISE EXCEPTION 'Esta Doll ya tiene 5 cartas en proceso';
        END IF;
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Creacion del trigger que llama la funcion anterior:
CREATE TRIGGER check_cartas_doll
BEFORE INSERT OR UPDATE ON Cartas
FOR EACH ROW EXECUTE FUNCTION validar_cartas_doll();


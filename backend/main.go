package main

import (
	"fmt"
	"log"
	"net/http"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
	"gorm.io/driver/postgres"
	"gorm.io/gorm"
)

// -----------------------------
// Modelos
// -----------------------------

type Doll struct {
	IDDoll         uint   `gorm:"primaryKey;column:id_doll" json:"id_doll"`
	Nombre         string `gorm:"column:nombre" json:"nombre"`
	Edad           int    `gorm:"column:edad" json:"edad"`
	Estado         bool   `gorm:"column:estado" json:"estado"`
	CartasEscritas int    `gorm:"column:cartas_escritas" json:"cartas_escritas"`
}

func (Doll) TableName() string { return "dolls" }

type Cliente struct {
	IDCliente uint   `gorm:"primaryKey;column:id_cliente" json:"id_cliente"`
	Nombre    string `gorm:"column:nombre" json:"nombre"`
	Ciudad    string `gorm:"column:ciudad" json:"ciudad"`
	Motivo    string `gorm:"column:motivo" json:"motivo"`
	Contacto  string `gorm:"column:contacto" json:"contacto"`
}

func (Cliente) TableName() string { return "clientes" }

type Carta struct {
	IDCarta   uint   `gorm:"primaryKey;column:id_carta" json:"id_carta"`
	IDCliente uint   `gorm:"column:id_cliente" json:"id_cliente"`
	IDDoll    *uint  `gorm:"column:id_doll" json:"id_doll"`
	Fecha     string `gorm:"column:fecha" json:"fecha"`
	Estado    string `gorm:"column:estado" json:"estado"`
	Contenido string `gorm:"column:contenido" json:"contenido"`
}

func (Carta) TableName() string { return "cartas" }

// -----------------------------
// DB
// -----------------------------

var db *gorm.DB

func initDB() {
	dsn := "host=localhost user=postgres password=1234 dbname=bd_proy2 port=5432 sslmode=disable"

	var err error
	db, err = gorm.Open(postgres.Open(dsn), &gorm.Config{})
	if err != nil {
		log.Fatal("Error al conectar con la base de datos:", err)
	}

	fmt.Println("Conectado a PostgreSQL")
	db.AutoMigrate(&Doll{}, &Cliente{}, &Carta{})
}

// -----------------------------
// Handlers
// -----------------------------

// DOLLS
func getDolls(c *gin.Context) {
	var dolls []Doll
	if err := db.Find(&dolls).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	c.JSON(http.StatusOK, dolls)
}

func createDoll(c *gin.Context) {
	var doll Doll
	if err := c.BindJSON(&doll); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	db.Create(&doll)
	c.JSON(http.StatusCreated, doll)
}

func updateDoll(c *gin.Context) {
	var doll Doll
	if db.First(&doll, c.Param("id")).Error != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Doll no encontrada"})
		return
	}
	if err := c.BindJSON(&doll); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	db.Save(&doll)
	c.JSON(http.StatusOK, doll)
}

func deleteDoll(c *gin.Context) {
	if db.Delete(&Doll{}, c.Param("id")).RowsAffected == 0 {
		c.JSON(http.StatusNotFound, gin.H{"error": "Doll no encontrada"})
		return
	}
	c.JSON(http.StatusOK, gin.H{"message": "Doll eliminada"})
}

func getDollById(c *gin.Context) {
	id := c.Param("id")
	var doll Doll
	if err := db.First(&doll, id).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Doll not found"})
		return
	}
	c.JSON(http.StatusOK, doll)
}

// CLIENTES
func getClientes(c *gin.Context) {
	var clientes []Cliente
	if err := db.Find(&clientes).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	c.JSON(http.StatusOK, clientes)
}

func createCliente(c *gin.Context) {
	var cliente Cliente
	if err := c.BindJSON(&cliente); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	db.Create(&cliente)
	c.JSON(http.StatusCreated, cliente)
}

func updateCliente(c *gin.Context) {
	var cliente Cliente
	if db.First(&cliente, c.Param("id")).Error != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Cliente no encontrado"})
		return
	}
	if err := c.BindJSON(&cliente); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	db.Save(&cliente)
	c.JSON(http.StatusOK, cliente)
}

func deleteCliente(c *gin.Context) {
	if db.Delete(&Cliente{}, c.Param("id")).RowsAffected == 0 {
		c.JSON(http.StatusNotFound, gin.H{"error": "Cliente no encontrado"})
		return
	}
	c.JSON(http.StatusOK, gin.H{"message": "Cliente eliminado"})
}

func getClienteById(c *gin.Context) {
	id := c.Param("id")
	var cliente Cliente
	if err := db.First(&cliente, id).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Cliente not found"})
		return
	}
	c.JSON(http.StatusOK, cliente)
}

// CARTAS
func getCartas(c *gin.Context) {
	var cartas []Carta
	if err := db.Find(&cartas).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	c.JSON(http.StatusOK, cartas)
}

func createCarta(c *gin.Context) {
	var carta Carta
	if err := c.BindJSON(&carta); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	// Asignar automáticamente una Doll disponible
	var doll Doll
	if err := db.Where("estado = ?", true).
		Order("cartas_escritas ASC").
		First(&doll).Error; err == nil {
		carta.IDDoll = &doll.IDDoll
	}

	db.Create(&carta)
	c.JSON(http.StatusCreated, carta)
}

func updateCarta(c *gin.Context) {
	var carta Carta
	if db.First(&carta, c.Param("id")).Error != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Carta no encontrada"})
		return
	}
	if err := c.BindJSON(&carta); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	db.Save(&carta)
	c.JSON(http.StatusOK, carta)
}

func deleteCarta(c *gin.Context) {
	var carta Carta
	if db.First(&carta, c.Param("id")).Error != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Carta no encontrada"})
		return
	}

	// Solo permitir eliminar cartas en estado borrador
	if carta.Estado != "borrador" {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Solo se pueden eliminar cartas en estado borrador"})
		return
	}

	db.Delete(&carta)
	c.JSON(http.StatusOK, gin.H{"message": "Carta eliminada"})
}

// BÚSQUEDAS
func searchClientes(c *gin.Context) {
	query := c.Query("q")
	var clientes []Cliente

	if query != "" {
		db.Where("nombre ILIKE ? OR ciudad ILIKE ?", "%"+query+"%", "%"+query+"%").Find(&clientes)
	} else {
		db.Find(&clientes)
	}

	c.JSON(http.StatusOK, clientes)
}

// REPORTES
func getDollStats(c *gin.Context) {
	id := c.Param("id")

	var stats struct {
		TotalCartas      int64 `json:"total_cartas"`
		ClientesUnicos   int64 `json:"clientes_unicos"`
		CartasPendientes int64 `json:"cartas_pendientes"`
	}

	// Total de cartas escritas por la doll
	db.Model(&Carta{}).Where("id_doll = ?", id).Count(&stats.TotalCartas)

	// Clientes únicos atendidos
	db.Model(&Carta{}).Where("id_doll = ?", id).Distinct("id_cliente").Count(&stats.ClientesUnicos)

	// Cartas pendientes (borrador)
	db.Model(&Carta{}).Where("id_doll = ? AND estado = ?", id, "borrador").Count(&stats.CartasPendientes)

	c.JSON(http.StatusOK, stats)
}

// -----------------------------
// MAIN
// -----------------------------

func main() {
	initDB()

	r := gin.Default()
	r.Use(cors.Default())

	// Dolls
	r.GET("/dolls", getDolls)
	r.GET("/dolls/:id", getDollById)
	r.POST("/dolls", createDoll)
	r.PUT("/dolls/:id", updateDoll)
	r.DELETE("/dolls/:id", deleteDoll)

	// Clientes
	r.GET("/clientes", getClientes)
	r.GET("/clientes/:id", getClienteById)
	r.POST("/clientes", createCliente)
	r.PUT("/clientes/:id", updateCliente)
	r.DELETE("/clientes/:id", deleteCliente)
	r.GET("/clientes/search", searchClientes)

	// Cartas
	r.GET("/cartas", getCartas)
	r.POST("/cartas", createCarta)
	r.PUT("/cartas/:id", updateCarta)
	r.DELETE("/cartas/:id", deleteCarta)

	// Reportes
	r.GET("/dolls/:id/stats", getDollStats)

	log.Println("🚀 API lista en http://localhost:8080")
	r.Run(":8080")
}

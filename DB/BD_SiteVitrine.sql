-- MySQL dump 10.13  Distrib 26.10.0, for Linux (x86_64)
--
-- Host: localhost    Database: Site_Vitrine
-- ------------------------------------------------------
-- Server version	26.10.0

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;
SET @MYSQLDUMP_TEMP_LOG_BIN = @@SESSION.SQL_LOG_BIN;
SET @@SESSION.SQL_LOG_BIN= 0;

--
-- GTID state at the beginning of the backup 
--

SET @@GLOBAL.GTID_PURGED=/*!80000 '+'*/ 'c2c9c3ab-e7ae-11f1-8527-72d9bb10b360:1-15';

--
-- Table structure for table `ADMINISTRATEURS`
--

DROP TABLE IF EXISTS `ADMINISTRATEURS`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `ADMINISTRATEURS` (
  `Id` int NOT NULL AUTO_INCREMENT,
  `Nom` varchar(100) NOT NULL,
  `Mot_de_passe` varchar(100) NOT NULL,
  `Cree_le` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`Id`)
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `ADMINISTRATEURS`
--

LOCK TABLES `ADMINISTRATEURS` WRITE;
/*!40000 ALTER TABLE `ADMINISTRATEURS` DISABLE KEYS */;
INSERT INTO `ADMINISTRATEURS` VALUES (1,'Mbouale Ntede','31a3e5fad3315b5efa84fa543edff15c5faeb67933535b036aca3713249df026','2026-11-24 04:08:35'),(2,'Biteghe Kit','368d954e232b0d12ffae5765974e1d1a879d25b18812e2cd23a714d751c4f91f','2026-11-24 04:08:35'),(3,'Ndoo Marceline','51b346ba5a40fa655238101c9f9354e9d21ea1ed6d905ab64b3482736c546961','2026-11-24 04:08:35'),(4,'Bilounga Claudia','39b282bdefbfb83ef31029b62a1295b5482c83ba264c9632fb1629485a330010','2026-11-24 04:08:35'),(5,'Mbene Marie','240e752997387dd779bf57f27fb07d37d3a48dfea41c9f58e944623a8a5b5bc4','2026-11-24 04:08:35'),(6,'Mballa Junior','9d324ffb2894028ba1bfebb59445af32d27c49b1c6cd1719dc11ce50dbe981e4','2026-11-24 04:08:35'),(7,'Ngo Nguidjoi','e9d5ae367254f10a3ef9eae6a5f97d4ad13880675ee4adbd36397312ab78d492','2026-11-24 04:08:35'),(8,'Effa Henri','04862a56aef6bf8d7c314857945d89026ed358ffee11a80e75efb738892228f4','2026-11-24 04:08:35');
/*!40000 ALTER TABLE `ADMINISTRATEURS` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `DEMANDES`
--

DROP TABLE IF EXISTS `DEMANDES`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `DEMANDES` (
  `Id` int NOT NULL AUTO_INCREMENT,
  `Nom` varchar(100) NOT NULL,
  `Numero` int NOT NULL,
  `Email` varchar(100) DEFAULT NULL,
  `Service_id` int NOT NULL,
  `Message` text,
  `statut` enum('nouvelle','a_traiter','traite') NOT NULL DEFAULT 'nouvelle',
  `Date` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`Id`),
  KEY `Service_id` (`Service_id`),
  CONSTRAINT `DEMANDES_ibfk_1` FOREIGN KEY (`Service_id`) REFERENCES `SERVICES` (`Service_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `DEMANDES`
--

LOCK TABLES `DEMANDES` WRITE;
/*!40000 ALTER TABLE `DEMANDES` DISABLE KEYS */;
/*!40000 ALTER TABLE `DEMANDES` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `SERVICES`
--

DROP TABLE IF EXISTS `SERVICES`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `SERVICES` (
  `Service_id` int NOT NULL AUTO_INCREMENT,
  `titre` varchar(50) NOT NULL,
  `description` varchar(255) NOT NULL,
  PRIMARY KEY (`Service_id`),
  UNIQUE KEY `titre` (`titre`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `SERVICES`
--

LOCK TABLES `SERVICES` WRITE;
/*!40000 ALTER TABLE `SERVICES` DISABLE KEYS */;
INSERT INTO `SERVICES` VALUES (1,'Creation de sites web','Un site clair,rapide et facile a mettre a jour,pense pour transformer les visiteurs en clients.'),(2,'Maintenance et assistance','Mises a jour, sauvegardes et depannage a distance'),(3,'Conseil et formation','Bien choisir vos outils et former vos equipes.');
/*!40000 ALTER TABLE `SERVICES` ENABLE KEYS */;
UNLOCK TABLES;
SET @@SESSION.SQL_LOG_BIN = @MYSQLDUMP_TEMP_LOG_BIN;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-11-24  4:23:18

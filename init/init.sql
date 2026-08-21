-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Aug 19, 2026 at 11:28 AM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `enda_clients`
--

-- --------------------------------------------------------

--
-- Table structure for table `agence`
--

CREATE TABLE IF NOT EXISTS `agence` (
  `id` char(36) NOT NULL,
  `agence` varchar(255) NOT NULL,
  `delegation` varchar(255) NOT NULL,
  `gouvernorat` varchar(255) NOT NULL,
  `region` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `agence`
--

INSERT IGNORE INTO `agence` (`id`, `agence`, `delegation`, `gouvernorat`, `region`) VALUES
('03f2be77-99b5-11f1-959d-00155db1d7d9', 'Tadhamen', 'Cité Ettadhamen', 'Ariana', 'GT2'),
('03f3f9b0-99b5-11f1-959d-00155db1d7d9', 'Tadhamen', 'El Mnihla', 'Ariana', 'GT2'),
('03f551f7-99b5-11f1-959d-00155db1d7d9', 'Sidi Thabet', 'Kalaât El Andalous', 'Ariana', 'GT1'),
('03f6c5c1-99b5-11f1-959d-00155db1d7d9', 'Ariana-Borj Louzir', 'L\'Ariana Ville', 'Ariana', 'GT1'),
('03f82409-99b5-11f1-959d-00155db1d7d9', 'Raoued', 'Raoued', 'Ariana', 'GT1'),
('03f8db6b-99b5-11f1-959d-00155db1d7d9', 'Sidi Thabet', 'Sidi Thabet', 'Ariana', 'GT1'),
('03fa2333-99b5-11f1-959d-00155db1d7d9', 'Ariana-Borj Louzir', 'Soukra', 'Ariana', 'GT1'),
('03fac527-99b5-11f1-959d-00155db1d7d9', 'Ben Arous', 'Ben Arous', 'Ben Arous', 'GT2'),
('03fb6ed5-99b5-11f1-959d-00155db1d7d9', 'Hammam Lif', 'Bou Mhel El Bassatine', 'Ben Arous', 'GT2'),
('03fc16a0-99b5-11f1-959d-00155db1d7d9', 'Kabaria', 'El Mourouj', 'Ben Arous', 'GT2'),
('03fcc838-99b5-11f1-959d-00155db1d7d9', 'Hammam Lif', 'Ezzahra', 'Ben Arous', 'GT2'),
('03fd7b86-99b5-11f1-959d-00155db1d7d9', 'Mhamdia/Fouchana', 'Fouchana', 'Ben Arous', 'GT2'),
('03feaf13-99b5-11f1-959d-00155db1d7d9', 'Hammam Lif', 'Hammam Chôtt', 'Ben Arous', 'GT2'),
('03ff6ddd-99b5-11f1-959d-00155db1d7d9', 'Hammam Lif', 'Hammam Lif', 'Ben Arous', 'GT2'),
('04002d6f-99b5-11f1-959d-00155db1d7d9', 'Ben Arous', 'La Nouvelle Medina', 'Ben Arous', 'GT2'),
('04017b17-99b5-11f1-959d-00155db1d7d9', 'Ben Arous', 'Megrine', 'Ben Arous', 'GT2'),
('04023bcf-99b5-11f1-959d-00155db1d7d9', 'Mhamdia/Fouchana', 'Mohamedia', 'Ben Arous', 'GT2'),
('040383cb-99b5-11f1-959d-00155db1d7d9', 'Morneg', 'Mornag', 'Ben Arous', 'GT2'),
('0404c748-99b5-11f1-959d-00155db1d7d9', 'Hammam Lif', 'Radès', 'Ben Arous', 'GT2'),
('040585d9-99b5-11f1-959d-00155db1d7d9', 'Bizerte', 'Bizerte Nord', 'Bizerte', 'Bizerte'),
('04072546-99b5-11f1-959d-00155db1d7d9', 'Bizerte Sud', 'Bizerte Sud', 'Bizerte', 'Bizerte'),
('0407de2f-99b5-11f1-959d-00155db1d7d9', 'Sejnene', 'Djoumine', 'Bizerte', 'Bizerte'),
('040917f7-99b5-11f1-959d-00155db1d7d9', 'El Alia', 'El Alia', 'Bizerte', 'Bizerte'),
('0409dba6-99b5-11f1-959d-00155db1d7d9', 'Ras Jebal', 'Ghar El Meleh', 'Bizerte', 'Bizerte'),
('040b5116-99b5-11f1-959d-00155db1d7d9', 'Mateur', 'Ghezala', 'Bizerte', 'Bizerte'),
('040c0d95-99b5-11f1-959d-00155db1d7d9', 'Mateur', 'Joumine', 'Bizerte', 'Bizerte'),
('040d603b-99b5-11f1-959d-00155db1d7d9', 'Mateur', 'Mateur', 'Bizerte', 'Bizerte'),
('040ecfbc-99b5-11f1-959d-00155db1d7d9', 'Menzel Bourguiba', 'Menzel Bourguiba', 'Bizerte', 'Bizerte'),
('04101048-99b5-11f1-959d-00155db1d7d9', 'Bizerte', 'Menzel Djemil', 'Bizerte', 'Bizerte'),
('0410d675-99b5-11f1-959d-00155db1d7d9', 'Ras Jebal', 'Ras Djebel', 'Bizerte', 'Bizerte'),
('04121d01-99b5-11f1-959d-00155db1d7d9', 'Sejnene', 'Sedjnane', 'Bizerte', 'Bizerte'),
('0412d79f-99b5-11f1-959d-00155db1d7d9', 'Menzel Bourguiba', 'Tinja', 'Bizerte', 'Bizerte'),
('0414b681-99b5-11f1-959d-00155db1d7d9', 'Mateur', 'Utique', 'Bizerte', 'Bizerte'),
('0415b5c0-99b5-11f1-959d-00155db1d7d9', 'Bizerte', 'Zarzouna', 'Bizerte', 'Bizerte'),
('0416ec08-99b5-11f1-959d-00155db1d7d9', 'Amdoun', 'Amdoun', 'Béja', 'Nord Ouest 1'),
('04179787-99b5-11f1-959d-00155db1d7d9', 'Béja', 'Béja Nord', 'Béja', 'Nord Ouest 1'),
('0418c77e-99b5-11f1-959d-00155db1d7d9', 'Béja', 'Béja Sud', 'Béja', 'Nord Ouest 1'),
('04197394-99b5-11f1-959d-00155db1d7d9', 'Mjez El Bab', 'Goubellat', 'Béja', 'Nord Ouest 1'),
('041aa73c-99b5-11f1-959d-00155db1d7d9', 'Mjez El Bab', 'Medjez El Bab', 'Béja', 'Nord Ouest 1'),
('041b5286-99b5-11f1-959d-00155db1d7d9', 'Nefza', 'Nefza', 'Béja', 'Nord Ouest 1'),
('041c040e-99b5-11f1-959d-00155db1d7d9', 'El-Krib', 'Teboursouk', 'Béja', 'Nord Ouest 2'),
('041d8b2c-99b5-11f1-959d-00155db1d7d9', 'Testour', 'Testour', 'Béja', 'Nord Ouest 1'),
('041e41ed-99b5-11f1-959d-00155db1d7d9', 'Boussalem', 'Tibar', 'Béja', 'Nord Ouest 1'),
('041eff5e-99b5-11f1-959d-00155db1d7d9', 'El Hamma', 'El Hamma', 'Gabès', 'Sud Est'),
('041fdece-99b5-11f1-959d-00155db1d7d9', 'Metouia', 'El Metouia', 'Gabès', 'Sud Est'),
('0420a859-99b5-11f1-959d-00155db1d7d9', 'Gabès', 'Gabes Medina', 'Gabès', 'Sud Est'),
('04216713-99b5-11f1-959d-00155db1d7d9', 'Gabès', 'Gabes Ouest', 'Gabès', 'Sud Est'),
('04222784-99b5-11f1-959d-00155db1d7d9', 'Gabès', 'Gabes Sud', 'Gabès', 'Sud Est'),
('0422e558-99b5-11f1-959d-00155db1d7d9', 'Gabès', 'Ghanouch', 'Gabès', 'Sud Est'),
('0423a5f5-99b5-11f1-959d-00155db1d7d9', 'Mareth', 'Mareth', 'Gabès', 'Sud Est'),
('0424747c-99b5-11f1-959d-00155db1d7d9', 'Gabès Sud', 'Matmata', 'Gabès', 'Sud Est'),
('042597ac-99b5-11f1-959d-00155db1d7d9', 'Metouia', 'Menzel El Habib', 'Gabès', 'Sud Est'),
('042679ad-99b5-11f1-959d-00155db1d7d9', 'Gabès Sud', 'Nouvelle Matmata', 'Gabès', 'Sud Est'),
('04275bbc-99b5-11f1-959d-00155db1d7d9', 'El Ksar', 'Belkhir', 'Gafsa', 'Sud Ouest'),
('04281804-99b5-11f1-959d-00155db1d7d9', 'El Ksar', 'EL Guetar', 'Gafsa', 'Sud Ouest'),
('0428cfe4-99b5-11f1-959d-00155db1d7d9', 'El Ksar', 'El Ksar', 'Gafsa', 'Sud Ouest'),
('04298a87-99b5-11f1-959d-00155db1d7d9', 'El Ksar', 'Gafsa Nord', 'Gafsa', 'Sud Ouest'),
('042a4af9-99b5-11f1-959d-00155db1d7d9', 'Gafsa', 'Gafsa Sud', 'Gafsa', 'Sud Ouest'),
('042b031e-99b5-11f1-959d-00155db1d7d9', 'El Ksar', 'Mdhila', 'Gafsa', 'Sud Ouest'),
('042bb281-99b5-11f1-959d-00155db1d7d9', 'Metlaoui', 'Metlaoui', 'Gafsa', 'Sud Ouest'),
('042c6d15-99b5-11f1-959d-00155db1d7d9', 'Metlaoui', 'Oum El Araies', 'Gafsa', 'Sud Ouest'),
('042d21dc-99b5-11f1-959d-00155db1d7d9', 'Metlaoui', 'Redeyef', 'Gafsa', 'Sud Ouest'),
('042de1de-99b5-11f1-959d-00155db1d7d9', 'Bir Lahfay', 'Sidi Aich', 'Gafsa', 'Centre Ouest 1'),
('042ea16c-99b5-11f1-959d-00155db1d7d9', 'Gafsa', 'Sidi Aïch', 'Gafsa', 'Sud Ouest'),
('042f6872-99b5-11f1-959d-00155db1d7d9', 'Sned', 'Sned', 'Gafsa', 'Sud Ouest'),
('043029a9-99b5-11f1-959d-00155db1d7d9', 'Fernana', 'Ain Draham', 'Jendouba', 'Nord Ouest 1'),
('0430efc1-99b5-11f1-959d-00155db1d7d9', 'Boussalem', 'Balta - Bou Aouane', 'Jendouba', 'Nord Ouest 1'),
('0432375d-99b5-11f1-959d-00155db1d7d9', 'Boussalem', 'Bou Salem', 'Jendouba', 'Nord Ouest 1'),
('04334e0f-99b5-11f1-959d-00155db1d7d9', 'Fernana', 'Fernana', 'Jendouba', 'Nord Ouest 1'),
('04347119-99b5-11f1-959d-00155db1d7d9', 'Ghardimaou', 'Ghardimaou', 'Jendouba', 'Nord Ouest 1'),
('04359860-99b5-11f1-959d-00155db1d7d9', 'Jendouba', 'Jendouba', 'Jendouba', 'Nord Ouest 1'),
('0436a187-99b5-11f1-959d-00155db1d7d9', 'Jendouba', 'Jendouba Nord', 'Jendouba', 'Nord Ouest 1'),
('0437562e-99b5-11f1-959d-00155db1d7d9', 'Jendouba', 'Nabeur', 'Jendouba', 'Nord Ouest 1'),
('04382c06-99b5-11f1-959d-00155db1d7d9', 'Jendouba', 'Oued Meliz', 'Jendouba', 'Nord Ouest 1'),
('04393108-99b5-11f1-959d-00155db1d7d9', 'Tabarka', 'Tabarka', 'Jendouba', 'Nord Ouest 1'),
('0439ff37-99b5-11f1-959d-00155db1d7d9', 'Bouhajla', 'Bouhajla', 'Kairouan', 'Centre Ouest 2'),
('043b1226-99b5-11f1-959d-00155db1d7d9', 'Oueslatia', 'EL Ouslatia', 'Kairouan', 'Centre Ouest 2'),
('043bbb2b-99b5-11f1-959d-00155db1d7d9', 'Al Aghalba', 'Echebika', 'Kairouan', 'Centre Ouest 2'),
('043c7725-99b5-11f1-959d-00155db1d7d9', 'Bouhajla', 'Echrarda', 'Kairouan', 'Centre Ouest 2'),
('043d94ac-99b5-11f1-959d-00155db1d7d9', 'Alaa', 'El Alâa', 'Kairouan', 'Centre Ouest 2'),
('043e5b81-99b5-11f1-959d-00155db1d7d9', 'Haffouz', 'Haffouz', 'Kairouan', 'Centre Ouest 2'),
('043fb1c9-99b5-11f1-959d-00155db1d7d9', 'Hajeb Lâayoun', 'Hajeb el Ayoun', 'Kairouan', 'Centre Ouest 2'),
('0440cc7c-99b5-11f1-959d-00155db1d7d9', 'Al Aghalba', 'Kairouan Nord', 'Kairouan', 'Centre Ouest 2'),
('04423d4e-99b5-11f1-959d-00155db1d7d9', 'Kairouan', 'Kairouan Sud', 'Kairouan', 'Centre Ouest 2'),
('04435c6a-99b5-11f1-959d-00155db1d7d9', 'Al Aghalba', 'Nasrallah', 'Kairouan', 'Centre Ouest 2'),
('04441cde-99b5-11f1-959d-00155db1d7d9', 'Kairouan', 'Ouled Chamekh', 'Kairouan', 'Centre Ouest 2'),
('0445f9f1-99b5-11f1-959d-00155db1d7d9', 'Sbikha', 'Sbikha', 'Kairouan', 'Centre Ouest 2'),
('0446ba76-99b5-11f1-959d-00155db1d7d9', 'Sbiba', 'Djedeliane', 'Kasserine', 'Centre Ouest 3'),
('0447c039-99b5-11f1-959d-00155db1d7d9', 'Thala', 'El Ayoun', 'Kasserine', 'Centre Ouest 3'),
('0448c97e-99b5-11f1-959d-00155db1d7d9', 'Kasserine', 'Ezzouhour', 'Kasserine', 'Centre Ouest 3'),
('0449a619-99b5-11f1-959d-00155db1d7d9', 'Feriana', 'Feriana', 'Kasserine', 'Centre Ouest 3'),
('044a9a1d-99b5-11f1-959d-00155db1d7d9', 'Foussana', 'Foussana', 'Kasserine', 'Centre Ouest 3'),
('044b5464-99b5-11f1-959d-00155db1d7d9', 'Sbitla', 'Hassi Ferid', 'Kasserine', 'Centre Ouest 3'),
('044c40e6-99b5-11f1-959d-00155db1d7d9', 'Thala', 'Hidra', 'Kasserine', 'Centre Ouest 3'),
('044d6145-99b5-11f1-959d-00155db1d7d9', 'Kasserine', 'Kasserine Nord', 'Kasserine', 'Centre Ouest 3'),
('044e37b7-99b5-11f1-959d-00155db1d7d9', 'Kasserine', 'Kasserine Sud', 'Kasserine', 'Centre Ouest 3'),
('044f4f9e-99b5-11f1-959d-00155db1d7d9', 'Feriana', 'Majel Bel Abbès', 'Kasserine', 'Centre Ouest 3'),
('0450610a-99b5-11f1-959d-00155db1d7d9', 'Feriana', 'Oum El Araies', 'Kasserine', 'Centre Ouest 3'),
('0451934c-99b5-11f1-959d-00155db1d7d9', 'Sbitla', 'Sbeitla', 'Kasserine', 'Centre Ouest 3'),
('0452588d-99b5-11f1-959d-00155db1d7d9', 'Sbiba', 'Sbiba', 'Kasserine', 'Centre Ouest 3'),
('0453752e-99b5-11f1-959d-00155db1d7d9', 'Thala', 'Thala', 'Kasserine', 'Centre Ouest 3'),
('045485f9-99b5-11f1-959d-00155db1d7d9', 'Douz', 'Douz Nord', 'Kebili', 'Sud Ouest'),
('0455befb-99b5-11f1-959d-00155db1d7d9', 'Douz', 'Douz Sud', 'Kebili', 'Sud Ouest'),
('0456ab87-99b5-11f1-959d-00155db1d7d9', 'Douz', 'Faouar', 'Kebili', 'Sud Ouest'),
('0457c3e9-99b5-11f1-959d-00155db1d7d9', 'Kébili', 'Kebeli Nord', 'Kebili', 'Sud Ouest'),
('0458be88-99b5-11f1-959d-00155db1d7d9', 'Kébili', 'Kebili Sud', 'Kebili', 'Sud Ouest'),
('0459a01b-99b5-11f1-959d-00155db1d7d9', 'Kébili', 'Souk El Ahed', 'Kebili', 'Sud Ouest'),
('045a5fa2-99b5-11f1-959d-00155db1d7d9', 'El Kef Ouest', 'Dahmani', 'Le Kef', 'Nord Ouest 2'),
('045b0fbe-99b5-11f1-959d-00155db1d7d9', 'Tajerouine', 'Djerissa', 'Le Kef', 'Nord Ouest 2'),
('045bc89e-99b5-11f1-959d-00155db1d7d9', 'El Kef Ouest', 'El Ksour', 'Le Kef', 'Nord Ouest 2'),
('045c75b5-99b5-11f1-959d-00155db1d7d9', 'Sers', 'Es-Sers', 'Le Kef', 'Nord Ouest 2'),
('045d2599-99b5-11f1-959d-00155db1d7d9', 'Tajerouine', 'Kalâat Khasbah', 'Le Kef', 'Nord Ouest 2'),
('045ddd37-99b5-11f1-959d-00155db1d7d9', 'Tajerouine', 'Kalâat Snan', 'Le Kef', 'Nord Ouest 2'),
('045e8d96-99b5-11f1-959d-00155db1d7d9', 'El Kef', 'Kef Est', 'Le Kef', 'Nord Ouest 2'),
('045f5f7d-99b5-11f1-959d-00155db1d7d9', 'El Kef', 'Kef Ouest', 'Le Kef', 'Nord Ouest 2'),
('04607169-99b5-11f1-959d-00155db1d7d9', 'El Kef', 'Nebeur', 'Le Kef', 'Nord Ouest 2'),
('04613130-99b5-11f1-959d-00155db1d7d9', 'Sakiet Sidi Youssef', 'Sakiet Sidi Youssef', 'Le Kef', 'Nord Ouest 2'),
('04627684-99b5-11f1-959d-00155db1d7d9', 'Tajerouine', 'Tajerouine', 'Le Kef', 'Nord Ouest 2'),
('0463e0ef-99b5-11f1-959d-00155db1d7d9', 'El Jem', 'Bou Merdès', 'Mahdia', 'Sahel'),
('0465663f-99b5-11f1-959d-00155db1d7d9', 'Chebba', 'Chebba', 'Mahdia', 'Sahel'),
('04661f21-99b5-11f1-959d-00155db1d7d9', 'El Jem', 'Chorbane', 'Mahdia', 'Sahel'),
('0466d811-99b5-11f1-959d-00155db1d7d9', 'El Jem', 'El Djem', 'Mahdia', 'Sahel'),
('04679c5b-99b5-11f1-959d-00155db1d7d9', 'El Jem', 'Essouassi', 'Mahdia', 'Sahel'),
('046879fc-99b5-11f1-959d-00155db1d7d9', 'Bouhajla', 'Hebira', 'Mahdia', 'Centre Ouest 2'),
('04692b8d-99b5-11f1-959d-00155db1d7d9', 'Mahdia', 'Ksour Essef', 'Mahdia', 'Sahel'),
('0469e038-99b5-11f1-959d-00155db1d7d9', 'Mahdia', 'Mahdia', 'Mahdia', 'Sahel'),
('046a9c26-99b5-11f1-959d-00155db1d7d9', 'Chebba', 'Melloulech', 'Mahdia', 'Sahel'),
('046b53fb-99b5-11f1-959d-00155db1d7d9', 'Kairouan', 'Ouled Chamekh', 'Mahdia', 'Centre Ouest 2'),
('046c1fd3-99b5-11f1-959d-00155db1d7d9', 'El Jem', 'Sidi Alouane', 'Mahdia', 'Sahel'),
('046ccbbd-99b5-11f1-959d-00155db1d7d9', 'Mornaguia', 'Borj Amri', 'Manouba', 'GT2'),
('046d72c1-99b5-11f1-959d-00155db1d7d9', 'Tebourba', 'Djedeida', 'Manouba', 'GT2'),
('046e335f-99b5-11f1-959d-00155db1d7d9', 'Douar Hicher', 'Douar Hicher', 'Manouba', 'GT2'),
('046ee893-99b5-11f1-959d-00155db1d7d9', 'Tebourba', 'El Battane', 'Manouba', 'GT2'),
('046f9fb1-99b5-11f1-959d-00155db1d7d9', 'Douar Hicher', 'Mannouba', 'Manouba', 'GT2'),
('04704f60-99b5-11f1-959d-00155db1d7d9', 'Mornaguia', 'Mornaguia', 'Manouba', 'GT2'),
('04710984-99b5-11f1-959d-00155db1d7d9', 'Oued Ellil', 'Oued Ellil', 'Manouba', 'GT2'),
('0471b6c9-99b5-11f1-959d-00155db1d7d9', 'Tebourba', 'Tebourba', 'Manouba', 'GT2'),
('04726f2b-99b5-11f1-959d-00155db1d7d9', 'Benguerdenne', 'Ben Guerdane', 'Medenine', 'Sud Est'),
('04732a2d-99b5-11f1-959d-00155db1d7d9', 'Medenine', 'Beni Khedech', 'Medenine', 'Sud Est'),
('0473e769-99b5-11f1-959d-00155db1d7d9', 'Jerba', 'Djerba Ajim', 'Medenine', 'Sud Est'),
('0474954e-99b5-11f1-959d-00155db1d7d9', 'Jerba', 'Djerba Houmet Souk', 'Medenine', 'Sud Est'),
('04754699-99b5-11f1-959d-00155db1d7d9', 'Jerba', 'Djerba Midoun', 'Medenine', 'Sud Est'),
('0475fe6c-99b5-11f1-959d-00155db1d7d9', 'Medenine', 'Medenine Nord', 'Medenine', 'Sud Est'),
('0476b457-99b5-11f1-959d-00155db1d7d9', 'Medenine', 'Medenine Sud', 'Medenine', 'Sud Est'),
('047769ce-99b5-11f1-959d-00155db1d7d9', 'Medenine', 'Sidi Makhloulf', 'Medenine', 'Sud Est'),
('04781658-99b5-11f1-959d-00155db1d7d9', 'Zarzis', 'Zarzis', 'Medenine', 'Sud Est'),
('0478c381-99b5-11f1-959d-00155db1d7d9', 'Moknine', 'Bekalta', 'Monastir', 'Sahel'),
('04797911-99b5-11f1-959d-00155db1d7d9', 'Jammel', 'Bembla', 'Monastir', 'Sahel'),
('047a264d-99b5-11f1-959d-00155db1d7d9', 'Jammel', 'Beni Hassen', 'Monastir', 'Sahel'),
('047adce3-99b5-11f1-959d-00155db1d7d9', 'Jammel', 'Jammel', 'Monastir', 'Sahel'),
('047b8a71-99b5-11f1-959d-00155db1d7d9', 'Ksar Hellal', 'Ksar Helal', 'Monastir', 'Sahel'),
('047c3ca6-99b5-11f1-959d-00155db1d7d9', 'Jammel', 'Ksibet El Mediouni', 'Monastir', 'Sahel'),
('047cfbe3-99b5-11f1-959d-00155db1d7d9', 'Moknine', 'Moknine', 'Monastir', 'Sahel'),
('047dbfb9-99b5-11f1-959d-00155db1d7d9', 'Monastir', 'Monastir', 'Monastir', 'Sahel'),
('047e9fe7-99b5-11f1-959d-00155db1d7d9', 'Msaken', 'Ouerdanine', 'Monastir', 'Sahel'),
('047f4f7c-99b5-11f1-959d-00155db1d7d9', 'Monastir', 'Sahline', 'Monastir', 'Sahel'),
('04801ffe-99b5-11f1-959d-00155db1d7d9', 'Ksar Hellal', 'Sayada-Lamta Bou-Hjar', 'Monastir', 'Sahel'),
('0480cd04-99b5-11f1-959d-00155db1d7d9', 'Moknine', 'Teboulba', 'Monastir', 'Sahel'),
('04817c38-99b5-11f1-959d-00155db1d7d9', 'Jammel', 'Zermadine', 'Monastir', 'Sahel'),
('04823168-99b5-11f1-959d-00155db1d7d9', 'Béni Khalled', 'Beni Khalled', 'Nabeul', 'Cap Bon'),
('0482e3df-99b5-11f1-959d-00155db1d7d9', 'Nabeul', 'Beni khiar', 'Nabeul', 'Cap Bon'),
('048394ff-99b5-11f1-959d-00155db1d7d9', 'Grombalia', 'Bou Argoub', 'Nabeul', 'Cap Bon'),
('04843c08-99b5-11f1-959d-00155db1d7d9', 'Nabeul', 'Dar Châabane El Fehri', 'Nabeul', 'Cap Bon'),
('0484f41c-99b5-11f1-959d-00155db1d7d9', 'Kélibia', 'El Haouaria', 'Nabeul', 'Cap Bon'),
('048635d4-99b5-11f1-959d-00155db1d7d9', 'Menzel Temim', 'El Mida', 'Nabeul', 'Cap Bon'),
('0486e42a-99b5-11f1-959d-00155db1d7d9', 'Grombalia', 'Grombalia', 'Nabeul', 'Cap Bon'),
('0487b710-99b5-11f1-959d-00155db1d7d9', 'Kélibia', 'Hammam El Guezaz', 'Nabeul', 'Cap Bon'),
('0488ba84-99b5-11f1-959d-00155db1d7d9', 'Hammamet', 'Hammamet', 'Nabeul', 'Cap Bon'),
('0489d7f6-99b5-11f1-959d-00155db1d7d9', 'Kélibia', 'Kelibia', 'Nabeul', 'Cap Bon'),
('048d18b4-99b5-11f1-959d-00155db1d7d9', 'Korba', 'Korba', 'Nabeul', 'Cap Bon'),
('048e2820-99b5-11f1-959d-00155db1d7d9', 'Menzel Bouzelfa', 'Menzel Bouzelfa', 'Nabeul', 'Cap Bon'),
('048f44ad-99b5-11f1-959d-00155db1d7d9', 'Menzel Temim', 'Menzel Temime', 'Nabeul', 'Cap Bon'),
('04904620-99b5-11f1-959d-00155db1d7d9', 'Nabeul', 'Nabeul', 'Nabeul', 'Cap Bon'),
('04916764-99b5-11f1-959d-00155db1d7d9', 'Soliman', 'Soliman', 'Nabeul', 'Cap Bon'),
('049244d1-99b5-11f1-959d-00155db1d7d9', 'Menzel Bouzelfa', 'Takelsa', 'Nabeul', 'Cap Bon'),
('049364a5-99b5-11f1-959d-00155db1d7d9', 'Sfax', 'Agareb', 'Sfax', 'Sahel'),
('0494826d-99b5-11f1-959d-00155db1d7d9', 'Jbeniana', 'Amra', 'Sfax', 'Sahel'),
('04952cc1-99b5-11f1-959d-00155db1d7d9', 'Sfax', 'Bir ali Ben Kelifa', 'Sfax', 'Sahel'),
('0495d7ce-99b5-11f1-959d-00155db1d7d9', 'Jbeniana', 'Djebeniana', 'Sfax', 'Sahel'),
('04968144-99b5-11f1-959d-00155db1d7d9', 'El Jem', 'El Hencha', 'Sfax', 'Sahel'),
('04972e97-99b5-11f1-959d-00155db1d7d9', 'Sfax', 'Ghraiba', 'Sfax', 'Sahel'),
('0497d902-99b5-11f1-959d-00155db1d7d9', 'Sakiet Eddayer', 'Kerkenah', 'Sfax', 'Sahel'),
('049885cd-99b5-11f1-959d-00155db1d7d9', 'Sfax', 'Mahres', 'Sfax', 'Sahel'),
('0499333e-99b5-11f1-959d-00155db1d7d9', 'Sfax', 'Menzel Chaker', 'Sfax', 'Sahel'),
('0499ffab-99b5-11f1-959d-00155db1d7d9', 'Sakiet Eddayer', 'Sakiet Eddaïer', 'Sfax', 'Sahel'),
('049aa95f-99b5-11f1-959d-00155db1d7d9', 'Sakiet Eddayer', 'Sakiet Ezzit', 'Sfax', 'Sahel'),
('049b59f3-99b5-11f1-959d-00155db1d7d9', 'Sfax', 'Sfax Ouest', 'Sfax', 'Sahel'),
('049c0aa7-99b5-11f1-959d-00155db1d7d9', 'Sfax', 'Sfax Sud', 'Sfax', 'Sahel'),
('049cbf98-99b5-11f1-959d-00155db1d7d9', 'Sakiet Eddayer', 'Sfax Ville', 'Sfax', 'Sahel'),
('049d5625-99b5-11f1-959d-00155db1d7d9', 'Skhira', 'Skhira', 'Sfax', 'Sud Est'),
('049e08a0-99b5-11f1-959d-00155db1d7d9', 'Sfax', 'Tina', 'Sfax', 'Sahel'),
('049eb66c-99b5-11f1-959d-00155db1d7d9', 'Bir Lahfay', 'Bir El Hafey', 'Sidi Bouzid', 'Centre Ouest 1'),
('049f650a-99b5-11f1-959d-00155db1d7d9', 'Jelma', 'Cebalet Ouled Asker', 'Sidi Bouzid', 'Centre Ouest 1'),
('04a011d6-99b5-11f1-959d-00155db1d7d9', 'Jelma', 'Jilma', 'Sidi Bouzid', 'Centre Ouest 1'),
('04a14da2-99b5-11f1-959d-00155db1d7d9', 'Souk Ejdid', 'Meknassy', 'Sidi Bouzid', 'Centre Ouest 1'),
('04a20939-99b5-11f1-959d-00155db1d7d9', 'Sned', 'Menzel Bouzaïenne', 'Sidi Bouzid', 'Sud Ouest'),
('04a2ba34-99b5-11f1-959d-00155db1d7d9', 'Skhira', 'Mezzouna', 'Sidi Bouzid', 'Sud Est'),
('04a389b5-99b5-11f1-959d-00155db1d7d9', 'Sidi-Bouzid', 'Ouled Haffouz', 'Sidi Bouzid', 'Centre Ouest 1'),
('04a4af20-99b5-11f1-959d-00155db1d7d9', 'Regueb', 'Regueb', 'Sidi Bouzid', 'Centre Ouest 1'),
('04a5bcc6-99b5-11f1-959d-00155db1d7d9', 'Bir Lahfay', 'Sidi Ali Ben Aoûn', 'Sidi Bouzid', 'Centre Ouest 1'),
('04a6dc56-99b5-11f1-959d-00155db1d7d9', 'Sidi-Bouzid', 'Sidi Bouzid Est', 'Sidi Bouzid', 'Centre Ouest 1'),
('04a793f5-99b5-11f1-959d-00155db1d7d9', 'Sidi-Bouzid', 'Sidi Bouzid Ouest', 'Sidi Bouzid', 'Centre Ouest 1'),
('04a8b11b-99b5-11f1-959d-00155db1d7d9', 'Souk Ejdid', 'Souk Jedid', 'Sidi Bouzid', 'Centre Ouest 1'),
('04a9744a-99b5-11f1-959d-00155db1d7d9', 'Bargou', 'Bargou', 'Siliana', 'Nord Ouest 2'),
('04aa8d99-99b5-11f1-959d-00155db1d7d9', 'BOUARADA', 'Bou Arada', 'Siliana', 'Nord Ouest 2'),
('04ab5c8a-99b5-11f1-959d-00155db1d7d9', 'El-Krib', 'Bourouis', 'Siliana', 'Nord Ouest 2'),
('04ac1a53-99b5-11f1-959d-00155db1d7d9', 'BOUARADA', 'El Aroussa', 'Siliana', 'Nord Ouest 2'),
('04acd7f9-99b5-11f1-959d-00155db1d7d9', 'El-Krib', 'El Krib', 'Siliana', 'Nord Ouest 2'),
('04adb4bf-99b5-11f1-959d-00155db1d7d9', 'Makthar', 'Er-Rouhia', 'Siliana', 'Nord Ouest 2'),
('04ae655d-99b5-11f1-959d-00155db1d7d9', 'Siliana', 'Gaâfour', 'Siliana', 'Nord Ouest 2'),
('04af1bca-99b5-11f1-959d-00155db1d7d9', 'Makthar', 'Kesra', 'Siliana', 'Nord Ouest 2'),
('04b05f0e-99b5-11f1-959d-00155db1d7d9', 'Makthar', 'Makthar', 'Siliana', 'Nord Ouest 2'),
('04b178cd-99b5-11f1-959d-00155db1d7d9', 'Siliana', 'Siliana Nord', 'Siliana', 'Nord Ouest 2'),
('04b28a3a-99b5-11f1-959d-00155db1d7d9', 'Siliana', 'Siliana Sud', 'Siliana', 'Nord Ouest 2'),
('04b33d6f-99b5-11f1-959d-00155db1d7d9', 'Akouda/Kalâa-Kbira', 'Akouda', 'Sousse', 'Sahel'),
('04b3f36b-99b5-11f1-959d-00155db1d7d9', 'Hammamet', 'Bouficha', 'Sousse', 'Cap Bon'),
('04b4a139-99b5-11f1-959d-00155db1d7d9', 'Enfidha', 'Enfidha', 'Sousse', 'Sahel'),
('04b55502-99b5-11f1-959d-00155db1d7d9', 'Akouda/Kalâa-Kbira', 'Hammam Sousse', 'Sousse', 'Sahel'),
('04b60ab8-99b5-11f1-959d-00155db1d7d9', 'Akouda/Kalâa-Kbira', 'Hergla', 'Sousse', 'Sahel'),
('04b6bd71-99b5-11f1-959d-00155db1d7d9', 'Akouda/Kalâa-Kbira', 'Kalaa Sghira', 'Sousse', 'Sahel'),
('04b77a88-99b5-11f1-959d-00155db1d7d9', 'Akouda/Kalâa-Kbira', 'Kalaâ Kebira', 'Sousse', 'Sahel'),
('04b82d8d-99b5-11f1-959d-00155db1d7d9', 'Sousse', 'Kalaâ Seghira', 'Sousse', 'Sahel'),
('04b8e541-99b5-11f1-959d-00155db1d7d9', 'Akouda/Kalâa-Kbira', 'Kondar', 'Sousse', 'Sahel'),
('04b9a43b-99b5-11f1-959d-00155db1d7d9', 'Msaken', 'M\'saken', 'Sousse', 'Sahel'),
('04ba9100-99b5-11f1-959d-00155db1d7d9', 'Akouda/Kalâa-Kbira', 'Sidi Bou Ali', 'Sousse', 'Sahel'),
('04bb4944-99b5-11f1-959d-00155db1d7d9', 'Kairouan', 'Sidi El Heni', 'Sousse', 'Centre Ouest 2'),
('04bc0007-99b5-11f1-959d-00155db1d7d9', 'Msaken', 'Sidi El Héni', 'Sousse', 'Sahel'),
('04bccc68-99b5-11f1-959d-00155db1d7d9', 'Sousse', 'Sousse Jaouhara', 'Sousse', 'Sahel'),
('04bd845c-99b5-11f1-959d-00155db1d7d9', 'Sousse', 'Sousse Jawhara', 'Sousse', 'Sahel'),
('04be34da-99b5-11f1-959d-00155db1d7d9', 'Sousse', 'Sousse Medina', 'Sousse', 'Sahel'),
('04bef5dc-99b5-11f1-959d-00155db1d7d9', 'Sousse', 'Sousse Riadh', 'Sousse', 'Sahel'),
('04c086b1-99b5-11f1-959d-00155db1d7d9', 'Sousse', 'Sousse Sidi Abdelhamid', 'Sousse', 'Sahel'),
('04c19910-99b5-11f1-959d-00155db1d7d9', 'Sousse', 'Zaouia - Ksiba - Thrayet', 'Sousse', 'Sahel'),
('04c248f6-99b5-11f1-959d-00155db1d7d9', 'Medenine', 'Bir Lahmar', 'Tataouine', 'Sud Est'),
('04c30899-99b5-11f1-959d-00155db1d7d9', 'Tataouine', 'Ghomrassen', 'Tataouine', 'Sud Est'),
('04c3d015-99b5-11f1-959d-00155db1d7d9', 'Tataouine', 'Smâr', 'Tataouine', 'Sud Est'),
('04c4a298-99b5-11f1-959d-00155db1d7d9', 'Tataouine', 'Tataouine Nord', 'Tataouine', 'Sud Est'),
('04c5742d-99b5-11f1-959d-00155db1d7d9', 'Tataouine', 'Tataouine Sud', 'Tataouine', 'Sud Est'),
('04c62d18-99b5-11f1-959d-00155db1d7d9', 'Tozeur', 'Degach', 'Tozeur', 'Sud Ouest'),
('04c6ef39-99b5-11f1-959d-00155db1d7d9', 'Nafta', 'Hazoua', 'Tozeur', 'Sud Ouest'),
('04c7af4b-99b5-11f1-959d-00155db1d7d9', 'Nafta', 'Nefta', 'Tozeur', 'Sud Ouest'),
('04c86c6f-99b5-11f1-959d-00155db1d7d9', 'Tozeur', 'Tameghza', 'Tozeur', 'Sud Ouest'),
('04c98c16-99b5-11f1-959d-00155db1d7d9', 'Tozeur', 'Tozeur', 'Tozeur', 'Sud Ouest'),
('04ca5b4b-99b5-11f1-959d-00155db1d7d9', 'Medina', 'Bab El Bhar', 'Tunis', 'GT1'),
('04cb1986-99b5-11f1-959d-00155db1d7d9', 'Medina', 'Bab Souika', 'Tunis', 'GT1'),
('04cbd2b7-99b5-11f1-959d-00155db1d7d9', 'El Kram', 'Carthage', 'Tunis', 'GT1'),
('04ccc8b6-99b5-11f1-959d-00155db1d7d9', 'Ariana-Borj Louzir', 'Cité El Khadhra', 'Tunis', 'GT1'),
('04cd8e8b-99b5-11f1-959d-00155db1d7d9', 'Ben Arous', 'Djebel Djelloud', 'Tunis', 'GT2'),
('04ce52d9-99b5-11f1-959d-00155db1d7d9', 'Sidi Hessine', 'El Hrairia', 'Tunis', 'GT1'),
('04cfff30-99b5-11f1-959d-00155db1d7d9', 'Kabaria', 'El Kabaria', 'Tunis', 'GT2'),
('04d0c2c7-99b5-11f1-959d-00155db1d7d9', 'Omrane', 'El Menzah', 'Tunis', 'GT1'),
('04d18a7a-99b5-11f1-959d-00155db1d7d9', 'Omrane', 'El Omrane', 'Tunis', 'GT1'),
('04d25169-99b5-11f1-959d-00155db1d7d9', 'Omrane', 'El Omrane Supérieur', 'Tunis', 'GT1'),
('04d30ba3-99b5-11f1-959d-00155db1d7d9', 'Ben Arous', 'El Ouardia', 'Tunis', 'GT2'),
('04d3d04f-99b5-11f1-959d-00155db1d7d9', 'Omrane', 'Ettahrir', 'Tunis', 'GT1'),
('04d48922-99b5-11f1-959d-00155db1d7d9', 'Zouhour', 'Ezzouhour', 'Tunis', 'GT1'),
('04d54b48-99b5-11f1-959d-00155db1d7d9', 'El Kram', 'La Goulette', 'Tunis', 'GT1'),
('04d60ba9-99b5-11f1-959d-00155db1d7d9', 'Marsa', 'La Marsa', 'Tunis', 'GT1'),
('04d6cec6-99b5-11f1-959d-00155db1d7d9', 'Medina', 'La Medina', 'Tunis', 'GT1'),
('04d790b4-99b5-11f1-959d-00155db1d7d9', 'Zouhour', 'Le Bardo', 'Tunis', 'GT1'),
('04d8d861-99b5-11f1-959d-00155db1d7d9', 'El Kram', 'Le Kram', 'Tunis', 'GT1'),
('04d9a2a0-99b5-11f1-959d-00155db1d7d9', 'Medina', 'Sidi El Béchir', 'Tunis', 'GT1'),
('04da7649-99b5-11f1-959d-00155db1d7d9', 'Sidi Hessine', 'Sidi Hassine', 'Tunis', 'GT1'),
('04db5a0c-99b5-11f1-959d-00155db1d7d9', 'Zouhour', 'Sijoumi', 'Tunis', 'GT1'),
('04dc9587-99b5-11f1-959d-00155db1d7d9', 'Zaghouan', 'Bir Mchergua', 'Zaghouan', 'Cap Bon'),
('04dd6fed-99b5-11f1-959d-00155db1d7d9', 'El Fahs', 'El Fahs', 'Zaghouan', 'Cap Bon'),
('04de747f-99b5-11f1-959d-00155db1d7d9', 'ENNADHOUR', 'En-Nadhour', 'Zaghouan', 'Cap Bon'),
('04df8359-99b5-11f1-959d-00155db1d7d9', 'Zaghouan', 'Ez-Zeriba', 'Zaghouan', 'Cap Bon'),
('04e0511b-99b5-11f1-959d-00155db1d7d9', 'ENNADHOUR', 'Saouaf', 'Zaghouan', 'Cap Bon'),
('04e1283a-99b5-11f1-959d-00155db1d7d9', 'Zaghouan', 'Zaghouan', 'Zaghouan', 'Cap Bon'),
('b91b461d-91ed-11f1-8c1b-00155db1d7d9', 'Tadhamen', 'Cité Ettadhamen', 'Ariana', 'GT2'),
('b91fa230-91ed-11f1-8c1b-00155db1d7d9', 'Tadhamen', 'El Mnihla', 'Ariana', 'GT2'),
('b920abd0-91ed-11f1-8c1b-00155db1d7d9', 'Sidi Thabet', 'Kalaât El Andalous', 'Ariana', 'GT1'),
('b92267eb-91ed-11f1-8c1b-00155db1d7d9', 'Ariana-Borj Louzir', 'L\'Ariana Ville', 'Ariana', 'GT1'),
('b926fdc4-91ed-11f1-8c1b-00155db1d7d9', 'Raoued', 'Raoued', 'Ariana', 'GT1'),
('b9280500-91ed-11f1-8c1b-00155db1d7d9', 'Sidi Thabet', 'Sidi Thabet', 'Ariana', 'GT1'),
('b92ade6c-91ed-11f1-8c1b-00155db1d7d9', 'Ariana-Borj Louzir', 'Soukra', 'Ariana', 'GT1'),
('b92d5246-91ed-11f1-8c1b-00155db1d7d9', 'Ben Arous', 'Ben Arous', 'Ben Arous', 'GT2'),
('b92ee05d-91ed-11f1-8c1b-00155db1d7d9', 'Hammam Lif', 'Bou Mhel El Bassatine', 'Ben Arous', 'GT2'),
('b93058ae-91ed-11f1-8c1b-00155db1d7d9', 'Kabaria', 'El Mourouj', 'Ben Arous', 'GT2'),
('b9321e23-91ed-11f1-8c1b-00155db1d7d9', 'Hammam Lif', 'Ezzahra', 'Ben Arous', 'GT2'),
('b93317ab-91ed-11f1-8c1b-00155db1d7d9', 'Mhamdia/Fouchana', 'Fouchana', 'Ben Arous', 'GT2'),
('b93457d7-91ed-11f1-8c1b-00155db1d7d9', 'Hammam Lif', 'Hammam Chôtt', 'Ben Arous', 'GT2'),
('b935b306-91ed-11f1-8c1b-00155db1d7d9', 'Hammam Lif', 'Hammam Lif', 'Ben Arous', 'GT2'),
('b936b9b9-91ed-11f1-8c1b-00155db1d7d9', 'Ben Arous', 'La Nouvelle Medina', 'Ben Arous', 'GT2'),
('b9379b2c-91ed-11f1-8c1b-00155db1d7d9', 'Ben Arous', 'Megrine', 'Ben Arous', 'GT2'),
('b9386ed4-91ed-11f1-8c1b-00155db1d7d9', 'Mhamdia/Fouchana', 'Mohamedia', 'Ben Arous', 'GT2'),
('b93961f0-91ed-11f1-8c1b-00155db1d7d9', 'Morneg', 'Mornag', 'Ben Arous', 'GT2'),
('b93a3656-91ed-11f1-8c1b-00155db1d7d9', 'Hammam Lif', 'Radès', 'Ben Arous', 'GT2'),
('b93b8113-91ed-11f1-8c1b-00155db1d7d9', 'Bizerte', 'Bizerte Nord', 'Bizerte', 'Bizerte'),
('b93c93a3-91ed-11f1-8c1b-00155db1d7d9', 'Bizerte Sud', 'Bizerte Sud', 'Bizerte', 'Bizerte'),
('b93d6e57-91ed-11f1-8c1b-00155db1d7d9', 'Sejnene', 'Djoumine', 'Bizerte', 'Bizerte'),
('b93e4ade-91ed-11f1-8c1b-00155db1d7d9', 'El Alia', 'El Alia', 'Bizerte', 'Bizerte'),
('b93fb6c1-91ed-11f1-8c1b-00155db1d7d9', 'Ras Jebal', 'Ghar El Meleh', 'Bizerte', 'Bizerte'),
('b941b900-91ed-11f1-8c1b-00155db1d7d9', 'Mateur', 'Ghezala', 'Bizerte', 'Bizerte'),
('b9442cf4-91ed-11f1-8c1b-00155db1d7d9', 'Mateur', 'Joumine', 'Bizerte', 'Bizerte'),
('b94604fd-91ed-11f1-8c1b-00155db1d7d9', 'Mateur', 'Mateur', 'Bizerte', 'Bizerte'),
('b947063a-91ed-11f1-8c1b-00155db1d7d9', 'Menzel Bourguiba', 'Menzel Bourguiba', 'Bizerte', 'Bizerte'),
('b948e1eb-91ed-11f1-8c1b-00155db1d7d9', 'Bizerte', 'Menzel Djemil', 'Bizerte', 'Bizerte'),
('b94a2134-91ed-11f1-8c1b-00155db1d7d9', 'Ras Jebal', 'Ras Djebel', 'Bizerte', 'Bizerte'),
('b94bf4f4-91ed-11f1-8c1b-00155db1d7d9', 'Sejnene', 'Sedjnane', 'Bizerte', 'Bizerte'),
('b94d776b-91ed-11f1-8c1b-00155db1d7d9', 'Menzel Bourguiba', 'Tinja', 'Bizerte', 'Bizerte'),
('b94ed1ce-91ed-11f1-8c1b-00155db1d7d9', 'Mateur', 'Utique', 'Bizerte', 'Bizerte'),
('b950149a-91ed-11f1-8c1b-00155db1d7d9', 'Bizerte', 'Zarzouna', 'Bizerte', 'Bizerte'),
('b951a786-91ed-11f1-8c1b-00155db1d7d9', 'Amdoun', 'Amdoun', 'Béja', 'Nord Ouest 1'),
('b95437b5-91ed-11f1-8c1b-00155db1d7d9', 'Béja', 'Béja Nord', 'Béja', 'Nord Ouest 1'),
('b95624d8-91ed-11f1-8c1b-00155db1d7d9', 'Béja', 'Béja Sud', 'Béja', 'Nord Ouest 1'),
('b9585991-91ed-11f1-8c1b-00155db1d7d9', 'Mjez El Bab', 'Goubellat', 'Béja', 'Nord Ouest 1'),
('b95a2a91-91ed-11f1-8c1b-00155db1d7d9', 'Mjez El Bab', 'Medjez El Bab', 'Béja', 'Nord Ouest 1'),
('b95b2404-91ed-11f1-8c1b-00155db1d7d9', 'Nefza', 'Nefza', 'Béja', 'Nord Ouest 1'),
('b95cd051-91ed-11f1-8c1b-00155db1d7d9', 'El-Krib', 'Teboursouk', 'Béja', 'Nord Ouest 2'),
('b95e886d-91ed-11f1-8c1b-00155db1d7d9', 'Testour', 'Testour', 'Béja', 'Nord Ouest 1'),
('b961c49f-91ed-11f1-8c1b-00155db1d7d9', 'Boussalem', 'Tibar', 'Béja', 'Nord Ouest 1'),
('b9657546-91ed-11f1-8c1b-00155db1d7d9', 'El Hamma', 'El Hamma', 'Gabès', 'Sud Est'),
('b969b750-91ed-11f1-8c1b-00155db1d7d9', 'Metouia', 'El Metouia', 'Gabès', 'Sud Est'),
('b96b2eaf-91ed-11f1-8c1b-00155db1d7d9', 'Gabès', 'Gabes Medina', 'Gabès', 'Sud Est'),
('b96ca7df-91ed-11f1-8c1b-00155db1d7d9', 'Gabès', 'Gabes Ouest', 'Gabès', 'Sud Est'),
('b96effa0-91ed-11f1-8c1b-00155db1d7d9', 'Gabès', 'Gabes Sud', 'Gabès', 'Sud Est'),
('b974c28d-91ed-11f1-8c1b-00155db1d7d9', 'Gabès', 'Ghanouch', 'Gabès', 'Sud Est'),
('b9760aec-91ed-11f1-8c1b-00155db1d7d9', 'Mareth', 'Mareth', 'Gabès', 'Sud Est'),
('b97732a2-91ed-11f1-8c1b-00155db1d7d9', 'Gabès Sud', 'Matmata', 'Gabès', 'Sud Est'),
('b9783fdb-91ed-11f1-8c1b-00155db1d7d9', 'Metouia', 'Menzel El Habib', 'Gabès', 'Sud Est'),
('b97947de-91ed-11f1-8c1b-00155db1d7d9', 'Gabès Sud', 'Nouvelle Matmata', 'Gabès', 'Sud Est'),
('b97a5139-91ed-11f1-8c1b-00155db1d7d9', 'El Ksar', 'Belkhir', 'Gafsa', 'Sud Ouest'),
('b97b48ff-91ed-11f1-8c1b-00155db1d7d9', 'El Ksar', 'EL Guetar', 'Gafsa', 'Sud Ouest'),
('b97c63a7-91ed-11f1-8c1b-00155db1d7d9', 'El Ksar', 'El Ksar', 'Gafsa', 'Sud Ouest'),
('b97d4310-91ed-11f1-8c1b-00155db1d7d9', 'El Ksar', 'Gafsa Nord', 'Gafsa', 'Sud Ouest'),
('b97e1898-91ed-11f1-8c1b-00155db1d7d9', 'Gafsa', 'Gafsa Sud', 'Gafsa', 'Sud Ouest'),
('b97f43ff-91ed-11f1-8c1b-00155db1d7d9', 'El Ksar', 'Mdhila', 'Gafsa', 'Sud Ouest'),
('b980971b-91ed-11f1-8c1b-00155db1d7d9', 'Metlaoui', 'Metlaoui', 'Gafsa', 'Sud Ouest'),
('b98456e7-91ed-11f1-8c1b-00155db1d7d9', 'Metlaoui', 'Oum El Araies', 'Gafsa', 'Sud Ouest'),
('b9858d48-91ed-11f1-8c1b-00155db1d7d9', 'Metlaoui', 'Redeyef', 'Gafsa', 'Sud Ouest'),
('b988230a-91ed-11f1-8c1b-00155db1d7d9', 'Bir Lahfay', 'Sidi Aich', 'Gafsa', 'Centre Ouest 1'),
('b989b4a0-91ed-11f1-8c1b-00155db1d7d9', 'Gafsa', 'Sidi Aïch', 'Gafsa', 'Sud Ouest'),
('b98b576f-91ed-11f1-8c1b-00155db1d7d9', 'Sned', 'Sned', 'Gafsa', 'Sud Ouest'),
('b98ceeab-91ed-11f1-8c1b-00155db1d7d9', 'Fernana', 'Ain Draham', 'Jendouba', 'Nord Ouest 1'),
('b98e2fda-91ed-11f1-8c1b-00155db1d7d9', 'Boussalem', 'Balta - Bou Aouane', 'Jendouba', 'Nord Ouest 1'),
('b98fc87f-91ed-11f1-8c1b-00155db1d7d9', 'Boussalem', 'Bou Salem', 'Jendouba', 'Nord Ouest 1'),
('b990f05c-91ed-11f1-8c1b-00155db1d7d9', 'Fernana', 'Fernana', 'Jendouba', 'Nord Ouest 1'),
('b992214e-91ed-11f1-8c1b-00155db1d7d9', 'Ghardimaou', 'Ghardimaou', 'Jendouba', 'Nord Ouest 1'),
('b9933cb9-91ed-11f1-8c1b-00155db1d7d9', 'Jendouba', 'Jendouba', 'Jendouba', 'Nord Ouest 1'),
('b99452c6-91ed-11f1-8c1b-00155db1d7d9', 'Jendouba', 'Jendouba Nord', 'Jendouba', 'Nord Ouest 1'),
('b9957724-91ed-11f1-8c1b-00155db1d7d9', 'Jendouba', 'Nabeur', 'Jendouba', 'Nord Ouest 1'),
('b9966601-91ed-11f1-8c1b-00155db1d7d9', 'Jendouba', 'Oued Meliz', 'Jendouba', 'Nord Ouest 1'),
('b997559e-91ed-11f1-8c1b-00155db1d7d9', 'Tabarka', 'Tabarka', 'Jendouba', 'Nord Ouest 1'),
('b9983e04-91ed-11f1-8c1b-00155db1d7d9', 'Bouhajla', 'Bouhajla', 'Kairouan', 'Centre Ouest 2'),
('b9992a5b-91ed-11f1-8c1b-00155db1d7d9', 'Oueslatia', 'EL Ouslatia', 'Kairouan', 'Centre Ouest 2'),
('b99a1a22-91ed-11f1-8c1b-00155db1d7d9', 'Al Aghalba', 'Echebika', 'Kairouan', 'Centre Ouest 2'),
('b99b0172-91ed-11f1-8c1b-00155db1d7d9', 'Bouhajla', 'Echrarda', 'Kairouan', 'Centre Ouest 2'),
('b99bfc5d-91ed-11f1-8c1b-00155db1d7d9', 'Alaa', 'El Alâa', 'Kairouan', 'Centre Ouest 2'),
('b99d208c-91ed-11f1-8c1b-00155db1d7d9', 'Haffouz', 'Haffouz', 'Kairouan', 'Centre Ouest 2'),
('b99e3457-91ed-11f1-8c1b-00155db1d7d9', 'Hajeb Lâayoun', 'Hajeb el Ayoun', 'Kairouan', 'Centre Ouest 2'),
('b9a024d2-91ed-11f1-8c1b-00155db1d7d9', 'Al Aghalba', 'Kairouan Nord', 'Kairouan', 'Centre Ouest 2'),
('b9a14043-91ed-11f1-8c1b-00155db1d7d9', 'Kairouan', 'Kairouan Sud', 'Kairouan', 'Centre Ouest 2'),
('b9a23a5b-91ed-11f1-8c1b-00155db1d7d9', 'Al Aghalba', 'Nasrallah', 'Kairouan', 'Centre Ouest 2'),
('b9a3a54b-91ed-11f1-8c1b-00155db1d7d9', 'Kairouan', 'Ouled Chamekh', 'Kairouan', 'Centre Ouest 2'),
('b9a4a6e4-91ed-11f1-8c1b-00155db1d7d9', 'Sbikha', 'Sbikha', 'Kairouan', 'Centre Ouest 2'),
('b9a5c622-91ed-11f1-8c1b-00155db1d7d9', 'Sbiba', 'Djedeliane', 'Kasserine', 'Centre Ouest 3'),
('b9a6ea90-91ed-11f1-8c1b-00155db1d7d9', 'Thala', 'El Ayoun', 'Kasserine', 'Centre Ouest 3'),
('b9a80ef4-91ed-11f1-8c1b-00155db1d7d9', 'Kasserine', 'Ezzouhour', 'Kasserine', 'Centre Ouest 3'),
('b9a92975-91ed-11f1-8c1b-00155db1d7d9', 'Feriana', 'Feriana', 'Kasserine', 'Centre Ouest 3'),
('b9aa5300-91ed-11f1-8c1b-00155db1d7d9', 'Foussana', 'Foussana', 'Kasserine', 'Centre Ouest 3'),
('b9abca1a-91ed-11f1-8c1b-00155db1d7d9', 'Sbitla', 'Hassi Ferid', 'Kasserine', 'Centre Ouest 3'),
('b9ae8b1b-91ed-11f1-8c1b-00155db1d7d9', 'Thala', 'Hidra', 'Kasserine', 'Centre Ouest 3'),
('b9afb315-91ed-11f1-8c1b-00155db1d7d9', 'Kasserine', 'Kasserine Nord', 'Kasserine', 'Centre Ouest 3'),
('b9b10f15-91ed-11f1-8c1b-00155db1d7d9', 'Kasserine', 'Kasserine Sud', 'Kasserine', 'Centre Ouest 3'),
('b9b23eb0-91ed-11f1-8c1b-00155db1d7d9', 'Feriana', 'Majel Bel Abbès', 'Kasserine', 'Centre Ouest 3'),
('b9b3b85d-91ed-11f1-8c1b-00155db1d7d9', 'Feriana', 'Oum El Araies', 'Kasserine', 'Centre Ouest 3'),
('b9b4dca6-91ed-11f1-8c1b-00155db1d7d9', 'Sbitla', 'Sbeitla', 'Kasserine', 'Centre Ouest 3'),
('b9b622ae-91ed-11f1-8c1b-00155db1d7d9', 'Sbiba', 'Sbiba', 'Kasserine', 'Centre Ouest 3'),
('b9b7b410-91ed-11f1-8c1b-00155db1d7d9', 'Thala', 'Thala', 'Kasserine', 'Centre Ouest 3'),
('b9b922f4-91ed-11f1-8c1b-00155db1d7d9', 'Douz', 'Douz Nord', 'Kebili', 'Sud Ouest'),
('b9baab6f-91ed-11f1-8c1b-00155db1d7d9', 'Douz', 'Douz Sud', 'Kebili', 'Sud Ouest'),
('b9bc3178-91ed-11f1-8c1b-00155db1d7d9', 'Douz', 'Faouar', 'Kebili', 'Sud Ouest'),
('b9be0123-91ed-11f1-8c1b-00155db1d7d9', 'Kébili', 'Kebeli Nord', 'Kebili', 'Sud Ouest'),
('b9c33b6c-91ed-11f1-8c1b-00155db1d7d9', 'Kébili', 'Kebili Sud', 'Kebili', 'Sud Ouest'),
('b9c4627b-91ed-11f1-8c1b-00155db1d7d9', 'Kébili', 'Souk El Ahed', 'Kebili', 'Sud Ouest'),
('b9c5b0a3-91ed-11f1-8c1b-00155db1d7d9', 'El Kef Ouest', 'Dahmani', 'Le Kef', 'Nord Ouest 2'),
('b9c6c28a-91ed-11f1-8c1b-00155db1d7d9', 'Tajerouine', 'Djerissa', 'Le Kef', 'Nord Ouest 2'),
('b9c7efdc-91ed-11f1-8c1b-00155db1d7d9', 'El Kef Ouest', 'El Ksour', 'Le Kef', 'Nord Ouest 2'),
('b9c91258-91ed-11f1-8c1b-00155db1d7d9', 'Sers', 'Es-Sers', 'Le Kef', 'Nord Ouest 2'),
('b9ca2d3d-91ed-11f1-8c1b-00155db1d7d9', 'Tajerouine', 'Kalâat Khasbah', 'Le Kef', 'Nord Ouest 2'),
('b9cb8778-91ed-11f1-8c1b-00155db1d7d9', 'Tajerouine', 'Kalâat Snan', 'Le Kef', 'Nord Ouest 2'),
('b9cd1a34-91ed-11f1-8c1b-00155db1d7d9', 'El Kef', 'Kef Est', 'Le Kef', 'Nord Ouest 2'),
('b9cf12cb-91ed-11f1-8c1b-00155db1d7d9', 'El Kef', 'Kef Ouest', 'Le Kef', 'Nord Ouest 2'),
('b9d0b71b-91ed-11f1-8c1b-00155db1d7d9', 'El Kef', 'Nebeur', 'Le Kef', 'Nord Ouest 2'),
('b9d22eea-91ed-11f1-8c1b-00155db1d7d9', 'Sakiet Sidi Youssef', 'Sakiet Sidi Youssef', 'Le Kef', 'Nord Ouest 2'),
('b9d3506f-91ed-11f1-8c1b-00155db1d7d9', 'Tajerouine', 'Tajerouine', 'Le Kef', 'Nord Ouest 2'),
('b9d43dff-91ed-11f1-8c1b-00155db1d7d9', 'El Jem', 'Bou Merdès', 'Mahdia', 'Sahel'),
('b9d66feb-91ed-11f1-8c1b-00155db1d7d9', 'Chebba', 'Chebba', 'Mahdia', 'Sahel'),
('b9d76383-91ed-11f1-8c1b-00155db1d7d9', 'El Jem', 'Chorbane', 'Mahdia', 'Sahel'),
('b9d8d9fb-91ed-11f1-8c1b-00155db1d7d9', 'El Jem', 'El Djem', 'Mahdia', 'Sahel'),
('b9da2ed5-91ed-11f1-8c1b-00155db1d7d9', 'El Jem', 'Essouassi', 'Mahdia', 'Sahel'),
('b9db05d9-91ed-11f1-8c1b-00155db1d7d9', 'Bouhajla', 'Hebira', 'Mahdia', 'Centre Ouest 2'),
('b9dc533d-91ed-11f1-8c1b-00155db1d7d9', 'Mahdia', 'Ksour Essef', 'Mahdia', 'Sahel'),
('b9dd6627-91ed-11f1-8c1b-00155db1d7d9', 'Mahdia', 'Mahdia', 'Mahdia', 'Sahel'),
('b9de94a5-91ed-11f1-8c1b-00155db1d7d9', 'Chebba', 'Melloulech', 'Mahdia', 'Sahel'),
('b9dfb0d2-91ed-11f1-8c1b-00155db1d7d9', 'Kairouan', 'Ouled Chamekh', 'Mahdia', 'Centre Ouest 2'),
('b9e0d56e-91ed-11f1-8c1b-00155db1d7d9', 'El Jem', 'Sidi Alouane', 'Mahdia', 'Sahel'),
('b9e1f8c3-91ed-11f1-8c1b-00155db1d7d9', 'Mornaguia', 'Borj Amri', 'Manouba', 'GT2'),
('b9e33753-91ed-11f1-8c1b-00155db1d7d9', 'Tebourba', 'Djedeida', 'Manouba', 'GT2'),
('b9e4542f-91ed-11f1-8c1b-00155db1d7d9', 'Douar Hicher', 'Douar Hicher', 'Manouba', 'GT2'),
('b9e5b11f-91ed-11f1-8c1b-00155db1d7d9', 'Tebourba', 'El Battane', 'Manouba', 'GT2'),
('b9e752f2-91ed-11f1-8c1b-00155db1d7d9', 'Douar Hicher', 'Mannouba', 'Manouba', 'GT2'),
('b9efd344-91ed-11f1-8c1b-00155db1d7d9', 'Mornaguia', 'Mornaguia', 'Manouba', 'GT2'),
('b9f1d6e0-91ed-11f1-8c1b-00155db1d7d9', 'Oued Ellil', 'Oued Ellil', 'Manouba', 'GT2'),
('b9f32615-91ed-11f1-8c1b-00155db1d7d9', 'Tebourba', 'Tebourba', 'Manouba', 'GT2'),
('b9f45260-91ed-11f1-8c1b-00155db1d7d9', 'Benguerdenne', 'Ben Guerdane', 'Medenine', 'Sud Est'),
('b9f54609-91ed-11f1-8c1b-00155db1d7d9', 'Medenine', 'Beni Khedech', 'Medenine', 'Sud Est'),
('b9f62a82-91ed-11f1-8c1b-00155db1d7d9', 'Jerba', 'Djerba Ajim', 'Medenine', 'Sud Est'),
('b9f7044d-91ed-11f1-8c1b-00155db1d7d9', 'Jerba', 'Djerba Houmet Souk', 'Medenine', 'Sud Est'),
('b9f80818-91ed-11f1-8c1b-00155db1d7d9', 'Jerba', 'Djerba Midoun', 'Medenine', 'Sud Est'),
('b9f9069d-91ed-11f1-8c1b-00155db1d7d9', 'Medenine', 'Medenine Nord', 'Medenine', 'Sud Est'),
('b9fa06ce-91ed-11f1-8c1b-00155db1d7d9', 'Medenine', 'Medenine Sud', 'Medenine', 'Sud Est'),
('b9faeb39-91ed-11f1-8c1b-00155db1d7d9', 'Medenine', 'Sidi Makhloulf', 'Medenine', 'Sud Est'),
('b9fc3f17-91ed-11f1-8c1b-00155db1d7d9', 'Zarzis', 'Zarzis', 'Medenine', 'Sud Est'),
('b9fd2638-91ed-11f1-8c1b-00155db1d7d9', 'Moknine', 'Bekalta', 'Monastir', 'Sahel'),
('b9fe5561-91ed-11f1-8c1b-00155db1d7d9', 'Jammel', 'Bembla', 'Monastir', 'Sahel'),
('b9ff58c2-91ed-11f1-8c1b-00155db1d7d9', 'Jammel', 'Beni Hassen', 'Monastir', 'Sahel'),
('ba007ca0-91ed-11f1-8c1b-00155db1d7d9', 'Jammel', 'Jammel', 'Monastir', 'Sahel'),
('ba01b0ec-91ed-11f1-8c1b-00155db1d7d9', 'Ksar Hellal', 'Ksar Helal', 'Monastir', 'Sahel'),
('ba02f4a4-91ed-11f1-8c1b-00155db1d7d9', 'Jammel', 'Ksibet El Mediouni', 'Monastir', 'Sahel'),
('ba0423a6-91ed-11f1-8c1b-00155db1d7d9', 'Moknine', 'Moknine', 'Monastir', 'Sahel'),
('ba05875d-91ed-11f1-8c1b-00155db1d7d9', 'Monastir', 'Monastir', 'Monastir', 'Sahel'),
('ba0680bc-91ed-11f1-8c1b-00155db1d7d9', 'Msaken', 'Ouerdanine', 'Monastir', 'Sahel'),
('ba0808e3-91ed-11f1-8c1b-00155db1d7d9', 'Monastir', 'Sahline', 'Monastir', 'Sahel'),
('ba0916b8-91ed-11f1-8c1b-00155db1d7d9', 'Ksar Hellal', 'Sayada-Lamta Bou-Hjar', 'Monastir', 'Sahel'),
('ba0dc4a9-91ed-11f1-8c1b-00155db1d7d9', 'Moknine', 'Teboulba', 'Monastir', 'Sahel'),
('ba0f07c6-91ed-11f1-8c1b-00155db1d7d9', 'Jammel', 'Zermadine', 'Monastir', 'Sahel'),
('ba0fe710-91ed-11f1-8c1b-00155db1d7d9', 'Béni Khalled', 'Beni Khalled', 'Nabeul', 'Cap Bon'),
('ba112ce1-91ed-11f1-8c1b-00155db1d7d9', 'Nabeul', 'Beni khiar', 'Nabeul', 'Cap Bon'),
('ba122d57-91ed-11f1-8c1b-00155db1d7d9', 'Grombalia', 'Bou Argoub', 'Nabeul', 'Cap Bon'),
('ba130404-91ed-11f1-8c1b-00155db1d7d9', 'Nabeul', 'Dar Châabane El Fehri', 'Nabeul', 'Cap Bon'),
('ba143916-91ed-11f1-8c1b-00155db1d7d9', 'Kélibia', 'El Haouaria', 'Nabeul', 'Cap Bon'),
('ba15494c-91ed-11f1-8c1b-00155db1d7d9', 'Menzel Temim', 'El Mida', 'Nabeul', 'Cap Bon'),
('ba16ba3a-91ed-11f1-8c1b-00155db1d7d9', 'Grombalia', 'Grombalia', 'Nabeul', 'Cap Bon'),
('ba17925e-91ed-11f1-8c1b-00155db1d7d9', 'Kélibia', 'Hammam El Guezaz', 'Nabeul', 'Cap Bon'),
('ba18a893-91ed-11f1-8c1b-00155db1d7d9', 'Hammamet', 'Hammamet', 'Nabeul', 'Cap Bon'),
('ba197899-91ed-11f1-8c1b-00155db1d7d9', 'Kélibia', 'Kelibia', 'Nabeul', 'Cap Bon'),
('ba1aa63b-91ed-11f1-8c1b-00155db1d7d9', 'Korba', 'Korba', 'Nabeul', 'Cap Bon'),
('ba1be584-91ed-11f1-8c1b-00155db1d7d9', 'Menzel Bouzelfa', 'Menzel Bouzelfa', 'Nabeul', 'Cap Bon'),
('ba1d6283-91ed-11f1-8c1b-00155db1d7d9', 'Menzel Temim', 'Menzel Temime', 'Nabeul', 'Cap Bon'),
('ba1eac21-91ed-11f1-8c1b-00155db1d7d9', 'Nabeul', 'Nabeul', 'Nabeul', 'Cap Bon'),
('ba2072b7-91ed-11f1-8c1b-00155db1d7d9', 'Soliman', 'Soliman', 'Nabeul', 'Cap Bon'),
('ba225eac-91ed-11f1-8c1b-00155db1d7d9', 'Menzel Bouzelfa', 'Takelsa', 'Nabeul', 'Cap Bon'),
('ba23ce39-91ed-11f1-8c1b-00155db1d7d9', 'Sfax', 'Agareb', 'Sfax', 'Sahel'),
('ba24db98-91ed-11f1-8c1b-00155db1d7d9', 'Jbeniana', 'Amra', 'Sfax', 'Sahel'),
('ba275c2f-91ed-11f1-8c1b-00155db1d7d9', 'Sfax', 'Bir ali Ben Kelifa', 'Sfax', 'Sahel'),
('ba284e31-91ed-11f1-8c1b-00155db1d7d9', 'Jbeniana', 'Djebeniana', 'Sfax', 'Sahel'),
('ba296cbc-91ed-11f1-8c1b-00155db1d7d9', 'El Jem', 'El Hencha', 'Sfax', 'Sahel'),
('ba2a9696-91ed-11f1-8c1b-00155db1d7d9', 'Sfax', 'Ghraiba', 'Sfax', 'Sahel'),
('ba2bc7ae-91ed-11f1-8c1b-00155db1d7d9', 'Sakiet Eddayer', 'Kerkenah', 'Sfax', 'Sahel'),
('ba2d4899-91ed-11f1-8c1b-00155db1d7d9', 'Sfax', 'Mahres', 'Sfax', 'Sahel'),
('ba2e5723-91ed-11f1-8c1b-00155db1d7d9', 'Sfax', 'Menzel Chaker', 'Sfax', 'Sahel'),
('ba2f4a32-91ed-11f1-8c1b-00155db1d7d9', 'Sakiet Eddayer', 'Sakiet Eddaïer', 'Sfax', 'Sahel'),
('ba307bc1-91ed-11f1-8c1b-00155db1d7d9', 'Sakiet Eddayer', 'Sakiet Ezzit', 'Sfax', 'Sahel'),
('ba315ef1-91ed-11f1-8c1b-00155db1d7d9', 'Sfax', 'Sfax Ouest', 'Sfax', 'Sahel'),
('ba32503f-91ed-11f1-8c1b-00155db1d7d9', 'Sfax', 'Sfax Sud', 'Sfax', 'Sahel'),
('ba333f09-91ed-11f1-8c1b-00155db1d7d9', 'Sakiet Eddayer', 'Sfax Ville', 'Sfax', 'Sahel'),
('ba34248b-91ed-11f1-8c1b-00155db1d7d9', 'Skhira', 'Skhira', 'Sfax', 'Sud Est'),
('ba3541a9-91ed-11f1-8c1b-00155db1d7d9', 'Sfax', 'Tina', 'Sfax', 'Sahel'),
('ba362f5e-91ed-11f1-8c1b-00155db1d7d9', 'Bir Lahfay', 'Bir El Hafey', 'Sidi Bouzid', 'Centre Ouest 1'),
('ba371ca1-91ed-11f1-8c1b-00155db1d7d9', 'Jelma', 'Cebalet Ouled Asker', 'Sidi Bouzid', 'Centre Ouest 1'),
('ba383ae2-91ed-11f1-8c1b-00155db1d7d9', 'Jelma', 'Jilma', 'Sidi Bouzid', 'Centre Ouest 1'),
('ba3910b2-91ed-11f1-8c1b-00155db1d7d9', 'Souk Ejdid', 'Meknassy', 'Sidi Bouzid', 'Centre Ouest 1'),
('ba39fc78-91ed-11f1-8c1b-00155db1d7d9', 'Sned', 'Menzel Bouzaïenne', 'Sidi Bouzid', 'Sud Ouest'),
('ba3b4e9f-91ed-11f1-8c1b-00155db1d7d9', 'Skhira', 'Mezzouna', 'Sidi Bouzid', 'Sud Est'),
('ba3c656d-91ed-11f1-8c1b-00155db1d7d9', 'Sidi-Bouzid', 'Ouled Haffouz', 'Sidi Bouzid', 'Centre Ouest 1'),
('ba3d9f08-91ed-11f1-8c1b-00155db1d7d9', 'Regueb', 'Regueb', 'Sidi Bouzid', 'Centre Ouest 1'),
('ba3f69de-91ed-11f1-8c1b-00155db1d7d9', 'Bir Lahfay', 'Sidi Ali Ben Aoûn', 'Sidi Bouzid', 'Centre Ouest 1'),
('ba409b7e-91ed-11f1-8c1b-00155db1d7d9', 'Sidi-Bouzid', 'Sidi Bouzid Est', 'Sidi Bouzid', 'Centre Ouest 1'),
('ba41d434-91ed-11f1-8c1b-00155db1d7d9', 'Sidi-Bouzid', 'Sidi Bouzid Ouest', 'Sidi Bouzid', 'Centre Ouest 1'),
('ba42be3c-91ed-11f1-8c1b-00155db1d7d9', 'Souk Ejdid', 'Souk Jedid', 'Sidi Bouzid', 'Centre Ouest 1'),
('ba43e647-91ed-11f1-8c1b-00155db1d7d9', 'Bargou', 'Bargou', 'Siliana', 'Nord Ouest 2'),
('ba44d37e-91ed-11f1-8c1b-00155db1d7d9', 'BOUARADA', 'Bou Arada', 'Siliana', 'Nord Ouest 2'),
('ba464dd5-91ed-11f1-8c1b-00155db1d7d9', 'El-Krib', 'Bourouis', 'Siliana', 'Nord Ouest 2'),
('ba47704f-91ed-11f1-8c1b-00155db1d7d9', 'BOUARADA', 'El Aroussa', 'Siliana', 'Nord Ouest 2'),
('ba48a641-91ed-11f1-8c1b-00155db1d7d9', 'El-Krib', 'El Krib', 'Siliana', 'Nord Ouest 2'),
('ba49c1c0-91ed-11f1-8c1b-00155db1d7d9', 'Makthar', 'Er-Rouhia', 'Siliana', 'Nord Ouest 2'),
('ba4b15b3-91ed-11f1-8c1b-00155db1d7d9', 'Siliana', 'Gaâfour', 'Siliana', 'Nord Ouest 2'),
('ba4c735b-91ed-11f1-8c1b-00155db1d7d9', 'Makthar', 'Kesra', 'Siliana', 'Nord Ouest 2'),
('ba4e3e9f-91ed-11f1-8c1b-00155db1d7d9', 'Makthar', 'Makthar', 'Siliana', 'Nord Ouest 2'),
('ba4f2501-91ed-11f1-8c1b-00155db1d7d9', 'Siliana', 'Siliana Nord', 'Siliana', 'Nord Ouest 2'),
('ba50027b-91ed-11f1-8c1b-00155db1d7d9', 'Siliana', 'Siliana Sud', 'Siliana', 'Nord Ouest 2'),
('ba50ef4a-91ed-11f1-8c1b-00155db1d7d9', 'Akouda/Kalâa-Kbira', 'Akouda', 'Sousse', 'Sahel'),
('ba523047-91ed-11f1-8c1b-00155db1d7d9', 'Hammamet', 'Bouficha', 'Sousse', 'Cap Bon'),
('ba534aa0-91ed-11f1-8c1b-00155db1d7d9', 'Enfidha', 'Enfidha', 'Sousse', 'Sahel'),
('ba54263b-91ed-11f1-8c1b-00155db1d7d9', 'Akouda/Kalâa-Kbira', 'Hammam Sousse', 'Sousse', 'Sahel'),
('ba55c958-91ed-11f1-8c1b-00155db1d7d9', 'Akouda/Kalâa-Kbira', 'Hergla', 'Sousse', 'Sahel'),
('ba59b93c-91ed-11f1-8c1b-00155db1d7d9', 'Akouda/Kalâa-Kbira', 'Kalaa Sghira', 'Sousse', 'Sahel'),
('ba5ad085-91ed-11f1-8c1b-00155db1d7d9', 'Akouda/Kalâa-Kbira', 'Kalaâ Kebira', 'Sousse', 'Sahel'),
('ba5bde54-91ed-11f1-8c1b-00155db1d7d9', 'Sousse', 'Kalaâ Seghira', 'Sousse', 'Sahel'),
('ba5da096-91ed-11f1-8c1b-00155db1d7d9', 'Akouda/Kalâa-Kbira', 'Kondar', 'Sousse', 'Sahel'),
('ba5ee8f4-91ed-11f1-8c1b-00155db1d7d9', 'Msaken', 'M\'saken', 'Sousse', 'Sahel'),
('ba6092f5-91ed-11f1-8c1b-00155db1d7d9', 'Akouda/Kalâa-Kbira', 'Sidi Bou Ali', 'Sousse', 'Sahel'),
('ba61aca9-91ed-11f1-8c1b-00155db1d7d9', 'Kairouan', 'Sidi El Heni', 'Sousse', 'Centre Ouest 2'),
('ba6332df-91ed-11f1-8c1b-00155db1d7d9', 'Msaken', 'Sidi El Héni', 'Sousse', 'Sahel'),
('ba6500b7-91ed-11f1-8c1b-00155db1d7d9', 'Sousse', 'Sousse Jaouhara', 'Sousse', 'Sahel'),
('ba6614fc-91ed-11f1-8c1b-00155db1d7d9', 'Sousse', 'Sousse Jawhara', 'Sousse', 'Sahel'),
('ba67c7bd-91ed-11f1-8c1b-00155db1d7d9', 'Sousse', 'Sousse Medina', 'Sousse', 'Sahel'),
('ba68d280-91ed-11f1-8c1b-00155db1d7d9', 'Sousse', 'Sousse Riadh', 'Sousse', 'Sahel'),
('ba6a825d-91ed-11f1-8c1b-00155db1d7d9', 'Sousse', 'Sousse Sidi Abdelhamid', 'Sousse', 'Sahel'),
('ba6c20c0-91ed-11f1-8c1b-00155db1d7d9', 'Sousse', 'Zaouia - Ksiba - Thrayet', 'Sousse', 'Sahel'),
('ba6d55c7-91ed-11f1-8c1b-00155db1d7d9', 'Medenine', 'Bir Lahmar', 'Tataouine', 'Sud Est'),
('ba6e6dfc-91ed-11f1-8c1b-00155db1d7d9', 'Tataouine', 'Ghomrassen', 'Tataouine', 'Sud Est'),
('ba6fab4f-91ed-11f1-8c1b-00155db1d7d9', 'Tataouine', 'Smâr', 'Tataouine', 'Sud Est'),
('ba710f6f-91ed-11f1-8c1b-00155db1d7d9', 'Tataouine', 'Tataouine Nord', 'Tataouine', 'Sud Est'),
('ba720339-91ed-11f1-8c1b-00155db1d7d9', 'Tataouine', 'Tataouine Sud', 'Tataouine', 'Sud Est'),
('ba72d82a-91ed-11f1-8c1b-00155db1d7d9', 'Tozeur', 'Degach', 'Tozeur', 'Sud Ouest'),
('ba73b472-91ed-11f1-8c1b-00155db1d7d9', 'Nafta', 'Hazoua', 'Tozeur', 'Sud Ouest'),
('ba74886d-91ed-11f1-8c1b-00155db1d7d9', 'Nafta', 'Nefta', 'Tozeur', 'Sud Ouest'),
('ba7567e1-91ed-11f1-8c1b-00155db1d7d9', 'Tozeur', 'Tameghza', 'Tozeur', 'Sud Ouest'),
('ba76467a-91ed-11f1-8c1b-00155db1d7d9', 'Tozeur', 'Tozeur', 'Tozeur', 'Sud Ouest'),
('ba773c8e-91ed-11f1-8c1b-00155db1d7d9', 'Medina', 'Bab El Bhar', 'Tunis', 'GT1'),
('ba781a55-91ed-11f1-8c1b-00155db1d7d9', 'Medina', 'Bab Souika', 'Tunis', 'GT1'),
('ba78ef3b-91ed-11f1-8c1b-00155db1d7d9', 'El Kram', 'Carthage', 'Tunis', 'GT1'),
('ba79ece6-91ed-11f1-8c1b-00155db1d7d9', 'Ariana-Borj Louzir', 'Cité El Khadhra', 'Tunis', 'GT1'),
('ba7b8fbc-91ed-11f1-8c1b-00155db1d7d9', 'Ben Arous', 'Djebel Djelloud', 'Tunis', 'GT2'),
('ba7ce3eb-91ed-11f1-8c1b-00155db1d7d9', 'Sidi Hessine', 'El Hrairia', 'Tunis', 'GT1'),
('ba7dec47-91ed-11f1-8c1b-00155db1d7d9', 'Kabaria', 'El Kabaria', 'Tunis', 'GT2'),
('ba7f8736-91ed-11f1-8c1b-00155db1d7d9', 'Omrane', 'El Menzah', 'Tunis', 'GT1'),
('ba806035-91ed-11f1-8c1b-00155db1d7d9', 'Omrane', 'El Omrane', 'Tunis', 'GT1'),
('ba81865b-91ed-11f1-8c1b-00155db1d7d9', 'Omrane', 'El Omrane Supérieur', 'Tunis', 'GT1'),
('ba82d87e-91ed-11f1-8c1b-00155db1d7d9', 'Ben Arous', 'El Ouardia', 'Tunis', 'GT2'),
('ba84abf4-91ed-11f1-8c1b-00155db1d7d9', 'Omrane', 'Ettahrir', 'Tunis', 'GT1'),
('ba86ab94-91ed-11f1-8c1b-00155db1d7d9', 'Zouhour', 'Ezzouhour', 'Tunis', 'GT1'),
('ba8805e2-91ed-11f1-8c1b-00155db1d7d9', 'El Kram', 'La Goulette', 'Tunis', 'GT1'),
('ba899416-91ed-11f1-8c1b-00155db1d7d9', 'Marsa', 'La Marsa', 'Tunis', 'GT1'),
('ba8b25e2-91ed-11f1-8c1b-00155db1d7d9', 'Medina', 'La Medina', 'Tunis', 'GT1'),
('ba8c53bc-91ed-11f1-8c1b-00155db1d7d9', 'Zouhour', 'Le Bardo', 'Tunis', 'GT1'),
('ba8dc366-91ed-11f1-8c1b-00155db1d7d9', 'El Kram', 'Le Kram', 'Tunis', 'GT1'),
('ba8ebe1b-91ed-11f1-8c1b-00155db1d7d9', 'Medina', 'Sidi El Béchir', 'Tunis', 'GT1'),
('ba90a450-91ed-11f1-8c1b-00155db1d7d9', 'Sidi Hessine', 'Sidi Hassine', 'Tunis', 'GT1'),
('ba919bf9-91ed-11f1-8c1b-00155db1d7d9', 'Zouhour', 'Sijoumi', 'Tunis', 'GT1'),
('ba92afb2-91ed-11f1-8c1b-00155db1d7d9', 'Zaghouan', 'Bir Mchergua', 'Zaghouan', 'Cap Bon'),
('ba9391e3-91ed-11f1-8c1b-00155db1d7d9', 'El Fahs', 'El Fahs', 'Zaghouan', 'Cap Bon'),
('ba946628-91ed-11f1-8c1b-00155db1d7d9', 'ENNADHOUR', 'En-Nadhour', 'Zaghouan', 'Cap Bon'),
('ba953e0e-91ed-11f1-8c1b-00155db1d7d9', 'Zaghouan', 'Ez-Zeriba', 'Zaghouan', 'Cap Bon'),
('ba96490c-91ed-11f1-8c1b-00155db1d7d9', 'ENNADHOUR', 'Saouaf', 'Zaghouan', 'Cap Bon'),
('ba9717a4-91ed-11f1-8c1b-00155db1d7d9', 'Zaghouan', 'Zaghouan', 'Zaghouan', 'Cap Bon');

-- --------------------------------------------------------

--
-- Table structure for table `app_user`
--

CREATE TABLE app_user (
    last_synced_at DATETIME(6) DEFAULT NULL,
    id BINARY(16) NOT NULL,
    roles VARCHAR(500) DEFAULT NULL,
    agence VARCHAR(255) DEFAULT NULL,
    email VARCHAR(255) DEFAULT NULL,
    first_name VARCHAR(255) DEFAULT NULL,
    keycloak_id VARCHAR(255) NOT NULL,
    last_name VARCHAR(255) DEFAULT NULL,
    region VARCHAR(255) DEFAULT NULL,
    username VARCHAR(255) NOT NULL,

    PRIMARY KEY (id),

    UNIQUE KEY (keycloak_id),
    UNIQUE KEY (username)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Table structure for table `audit_entry`
--

CREATE TABLE `audit_entry` (
  `date_action` datetime(6) NOT NULL,
  `demande_id` binary(16) NOT NULL,
  `id` binary(16) NOT NULL,
  `ancienne_valeur` varchar(500) DEFAULT NULL,
  `nouvelle_valeur` varchar(500) DEFAULT NULL,
  `auteur_nom` varchar(255) DEFAULT NULL,
  `auteur_username` varchar(255) NOT NULL,
  `champ` varchar(255) DEFAULT NULL,
  `action` enum('CREATION','MODIFICATION','SUPPRESSION') NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;


--
-- Table structure for table `commentaire`
--

CREATE TABLE `commentaire` (
  `date_creation` datetime(6) NOT NULL,
  `demande_id` binary(16) NOT NULL,
  `id` binary(16) NOT NULL,
  `texte` varchar(1000) NOT NULL,
  `auteur_nom` varchar(255) DEFAULT NULL,
  `auteur_username` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;


CREATE TABLE `demande_client` (
  `capacite_remboursement` int(11) DEFAULT NULL,
  `contacte` bit(1) NOT NULL,
  `date_prevu_traitement` date DEFAULT NULL,
  `date_saisie` date DEFAULT NULL,
  `eligibility_score` double DEFAULT NULL,
  `interesse` bit(1) DEFAULT NULL,
  `joignable` bit(1) DEFAULT NULL,
  `numero_demande` int(11) NOT NULL,
  `ppe` bit(1) DEFAULT NULL,
  `repertorie` bit(1) DEFAULT NULL,
  `valide` bit(1) NOT NULL,
  `verrouille_depuis` datetime(6) DEFAULT NULL,
  `id` binary(16) NOT NULL,
  `utilisateur_id` binary(16) DEFAULT NULL,
  `observation` varchar(2000) DEFAULT NULL,
  `activite` varchar(255) DEFAULT NULL,
  `adresse_projet` varchar(255) DEFAULT NULL,
  `agence` varchar(255) DEFAULT NULL,
  `besoin` varchar(255) DEFAULT NULL,
  `duree_pret` varchar(255) DEFAULT NULL,
  `montant` varchar(255) DEFAULT NULL,
  `retour_agence` varchar(255) DEFAULT NULL,
  `secteur_activite` varchar(255) DEFAULT NULL,
  `statut_projet` varchar(255) DEFAULT NULL,
  `type_client` varchar(255) DEFAULT NULL,
  `verrouille_par` varchar(255) DEFAULT NULL,
  `canal` enum('AGENCE','CALL_CENTER','FACEBOOK','TELEPHONE','WEB','WHATSAPP') DEFAULT NULL,
  `statut` enum('DEMANDE_COMPLEMENT','DEMANDE_RENOUVELLEMENT','MANQUE_INFORMATION','NON_SAISIE','SAISIE') NOT NULL,
  `type_demande` enum('PREMIER_PRET','REINTEGRATION','RENOUVELLEMENT') DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;


CREATE TABLE `prospect_formulaire` (
  `capacite_remboursement` int(11) DEFAULT NULL,
  `date_naissance` date DEFAULT NULL,
  `timestamp` datetime(6) DEFAULT NULL,
  `id` binary(16) NOT NULL,
  `remarques` varchar(2000) DEFAULT NULL,
  `adresse` varchar(255) DEFAULT NULL,
  `agence_proche` varchar(255) DEFAULT NULL,
  `cin` varchar(255) DEFAULT NULL,
  `code_postal` varchar(255) DEFAULT NULL,
  `delegation` varchar(255) DEFAULT NULL,
  `duree_pret` varchar(255) DEFAULT NULL,
  `genre` varchar(255) DEFAULT NULL,
  `gouvernorat` varchar(255) DEFAULT NULL,
  `montant_demande` varchar(255) DEFAULT NULL,
  `nom` varchar(255) DEFAULT NULL,
  `prenom` varchar(255) DEFAULT NULL,
  `projet` varchar(255) DEFAULT NULL,
  `secteur_activite` varchar(255) DEFAULT NULL,
  `situation_familiale` varchar(255) DEFAULT NULL,
  `telephone` varchar(255) DEFAULT NULL,
  `type_demande` varchar(255) DEFAULT NULL,
  `utilisation_pret` varchar(255) DEFAULT NULL,
  `canal` enum('AGENCE','CALL_CENTER','FACEBOOK','TELEPHONE','WEB','WHATSAPP') DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;



--
-- Table structure for table `saved_filter`
--

CREATE TABLE `saved_filter` (
  `created_at` datetime(6) DEFAULT NULL,
  `id` binary(16) NOT NULL,
  `keycloak_id` varchar(255) NOT NULL,
  `name` varchar(255) NOT NULL,
  `filters_json` tinytext NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `saved_filter`
--

INSERT INTO `saved_filter` (`created_at`, `id`, `keycloak_id`, `name`, `filters_json`) VALUES
('2026-08-10 07:56:06.000000', 0x314e6f328d074d57809a402238e6ff84, '4656f2f0-f0e7-4b63-9df6-336b36cf50ed', 'juillet', '{\"cin\":\"\",\"telephone\":\"\",\"statutProjet\":\"\",\"activite\":\"\",\"adresseProjet\":\"\",\"montant\":\"\",\"region\":\"\",\"agence\":\"\",\"canal\":\"\",\"statut\":\"\",\"contacte\":\"\",\"joignable\":\"\",\"interesse\":\"\",\"dateFrom\":\"2026-07-01\",\"dateTo\":\"2026-07-31\"}'),
('2026-08-10 08:53:23.000000', 0x35adaab6cfe34b43b5c06b8330ec7a04, '4656f2f0-f0e7-4b63-9df6-336b36cf50ed', 'aout', '{\"cin\":\"\",\"telephone\":\"\",\"statutProjet\":\"\",\"activite\":\"\",\"adresseProjet\":\"\",\"montant\":\"\",\"region\":\"\",\"agence\":\"\",\"canal\":\"\",\"statut\":\"\",\"contacte\":\"\",\"joignable\":\"\",\"interesse\":\"\",\"dateFrom\":\"2026-08-01\",\"dateTo\":\"2026-08-31\"}'),
('2026-08-10 09:14:16.000000', 0x4486ac231ab149bda8cdca4de05de177, '4656f2f0-f0e7-4b63-9df6-336b36cf50ed', 'sans agence', '{\"cin\":\"\",\"telephone\":\"\",\"statutProjet\":\"\",\"activite\":\"\",\"adresseProjet\":\"\",\"montant\":\"\",\"region\":\"\",\"agence\":\"SANS_AGENCE\",\"canal\":\"\",\"statut\":\"\",\"contacte\":\"\",\"joignable\":\"\",\"interesse\":\"\",\"dateFrom\":\"\",\"dateTo\":\"\"}'),
('2026-08-11 08:47:04.000000', 0xdb5273f9ad1f4d85a8d7d7ea5dfc640a, '4656f2f0-f0e7-4b63-9df6-336b36cf50ed', 'douar-hicher-mannouba', '{\"cin\":\"\",\"telephone\":\"\",\"statutProjet\":\"\",\"activite\":\"\",\"adresseProjet\":\"\",\"montant\":\"\",\"region\":\"\",\"agence\":\"Douar Hicher\",\"canal\":\"\",\"statut\":\"\",\"contacte\":\"\",\"joignable\":\"\",\"interesse\":\"\",\"dateFrom\":\"\",\"dateTo\":\"\"}'),
('2026-08-07 13:24:55.000000', 0xf9b2b997357c4a8397537027c7367c7e, '4656f2f0-f0e7-4b63-9df6-336b36cf50ed', 'bizete', '{\"cin\":\"\",\"telephone\":\"\",\"statutProjet\":\"\",\"activite\":\"\",\"adresseProjet\":\"\",\"montant\":\"\",\"region\":\"Bizerte\",\"agence\":\"Bizerte Sud\",\"canal\":\"\",\"statut\":\"\",\"contacte\":\"\",\"joignable\":\"\",\"interesse\":\"\",\"dateFrom\":\"\",\"dateTo\":\"\"}');

-- --------------------------------------------------------

--
-- Table structure for table `utilisateur`
--

CREATE TABLE `utilisateur` (
  `date_emission_cin` date DEFAULT NULL,
  `date_naissance` date DEFAULT NULL,
  `id` binary(16) NOT NULL,
  `adresse_domicile` varchar(255) DEFAULT NULL,
  `cin` varchar(255) DEFAULT NULL,
  `code_postal` varchar(255) DEFAULT NULL,
  `delegation` varchar(255) DEFAULT NULL,
  `genre` varchar(255) DEFAULT NULL,
  `gouvernorat` varchar(255) DEFAULT NULL,
  `nom` varchar(255) DEFAULT NULL,
  `prenom` varchar(255) DEFAULT NULL,
  `region` varchar(255) DEFAULT NULL,
  `situation_familiale` varchar(255) DEFAULT NULL,
  `telephone` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;


CREATE TABLE notification (
    id BINARY(16) NOT NULL,
    destinataire_id BINARY(16) NOT NULL,
    titre VARCHAR(255) NOT NULL,
    message VARCHAR(1000),
    lu BIT(1) NOT NULL DEFAULT b'0',
    date_creation DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    lien VARCHAR(255),

    PRIMARY KEY (id),

    CONSTRAINT fk_notification_destinataire
        FOREIGN KEY (destinataire_id)
        REFERENCES app_user(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
--
-- Indexes for table `agence`
--
ALTER TABLE `agence`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `app_user`
-- (PRIMARY KEY and UNIQUE KEYs already declared in the CREATE TABLE above)
--

--
-- Indexes for table `audit_entry`
--
ALTER TABLE `audit_entry`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `commentaire`
--
ALTER TABLE `commentaire`
  ADD PRIMARY KEY (`id`),
  ADD KEY `FKcccsi36in47tcpsuvfttkek54` (`demande_id`);

--
-- Indexes for table `demande_client`
--
ALTER TABLE `demande_client`
  ADD PRIMARY KEY (`id`),
  ADD KEY `FKj396hfe2me8t8pk19t6ty2pyw` (`utilisateur_id`);

--
-- Indexes for table `notification`
-- (PRIMARY KEY and FOREIGN KEY index already declared in the CREATE TABLE above)
--

--
-- Indexes for table `prospect_formulaire`
--
ALTER TABLE `prospect_formulaire`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `saved_filter`
--
ALTER TABLE `saved_filter`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `utilisateur`
--
ALTER TABLE `utilisateur`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `UKewdr1enik7pioy1xd2wcmulp0` (`cin`);

--
-- Constraints for dumped tables
--

--
-- Constraints for table `commentaire`
--
ALTER TABLE `commentaire`
  ADD CONSTRAINT `FKcccsi36in47tcpsuvfttkek54` FOREIGN KEY (`demande_id`) REFERENCES `demande_client` (`id`);

--
-- Constraints for table `demande_client`
--
ALTER TABLE `demande_client`
  ADD CONSTRAINT `FKj396hfe2me8t8pk19t6ty2pyw` FOREIGN KEY (`utilisateur_id`) REFERENCES `utilisateur` (`id`);

--
-- Constraints for table `notification`
-- (already declared inline in the CREATE TABLE statement above)
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;

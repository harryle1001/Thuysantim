-- THỦY SẢN TÍM — database schema (MySQL 5.7+/8, MariaDB 10.4+)
-- Multilingual text is stored as JSON strings: {"vi": "...", "en": "...", "zh": "..."}

CREATE TABLE IF NOT EXISTS users (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(190) NOT NULL UNIQUE,
  name VARCHAR(120) NOT NULL,
  password_hash VARCHAR(100) NOT NULL,
  role VARCHAR(20) NOT NULL DEFAULT 'admin',
  last_login_at DATETIME NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS categories (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(160) NOT NULL UNIQUE,
  name TEXT NOT NULL,
  description TEXT NULL,
  icon VARCHAR(40) NOT NULL DEFAULT 'drop',
  sort_order INT NOT NULL DEFAULT 0,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS products (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(160) NOT NULL UNIQUE,
  sku VARCHAR(60) NOT NULL,
  category_id INT UNSIGNED NULL,
  species VARCHAR(40) NOT NULL DEFAULT 'all',
  name TEXT NOT NULL,
  summary TEXT NULL,
  description MEDIUMTEXT NULL,
  composition MEDIUMTEXT NULL,
  usage_text MEDIUMTEXT NULL,
  dosage MEDIUMTEXT NULL,
  variants TEXT NOT NULL,
  image VARCHAR(255) NULL,
  gallery TEXT NULL,
  color VARCHAR(20) NOT NULL DEFAULT '#6d28d9',
  badge VARCHAR(40) NULL,
  rating DECIMAL(2,1) NOT NULL DEFAULT 5.0,
  is_featured TINYINT(1) NOT NULL DEFAULT 0,
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  sort_order INT NOT NULL DEFAULT 0,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  KEY idx_products_category (category_id),
  KEY idx_products_active (is_active, sort_order)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS posts (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(190) NOT NULL UNIQUE,
  title TEXT NOT NULL,
  excerpt TEXT NULL,
  body MEDIUMTEXT NULL,
  topic VARCHAR(40) NOT NULL DEFAULT 'technique',
  cover VARCHAR(255) NULL,
  author VARCHAR(120) NOT NULL DEFAULT 'Phòng Kỹ thuật Thủy Sản Tím',
  read_minutes INT NOT NULL DEFAULT 5,
  is_published TINYINT(1) NOT NULL DEFAULT 1,
  published_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  KEY idx_posts_pub (is_published, published_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS diseases (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(160) NOT NULL UNIQUE,
  species VARCHAR(40) NOT NULL DEFAULT 'shrimp',
  severity VARCHAR(20) NOT NULL DEFAULT 'medium',
  name TEXT NOT NULL,
  pathogen TEXT NULL,
  symptoms MEDIUMTEXT NULL,
  causes MEDIUMTEXT NULL,
  prevention MEDIUMTEXT NULL,
  treatment MEDIUMTEXT NULL,
  product_ids VARCHAR(255) NULL,
  sort_order INT NOT NULL DEFAULT 0,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS orders (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  code VARCHAR(20) NOT NULL UNIQUE,
  customer_name VARCHAR(160) NOT NULL,
  phone VARCHAR(30) NOT NULL,
  email VARCHAR(190) NULL,
  province VARCHAR(120) NULL,
  address VARCHAR(255) NOT NULL,
  note TEXT NULL,
  items MEDIUMTEXT NOT NULL,
  subtotal BIGINT NOT NULL DEFAULT 0,
  shipping_fee BIGINT NOT NULL DEFAULT 0,
  total BIGINT NOT NULL DEFAULT 0,
  payment_method VARCHAR(20) NOT NULL,
  payment_status VARCHAR(20) NOT NULL DEFAULT 'unpaid',
  payment_ref VARCHAR(120) NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'new',
  locale VARCHAR(5) NOT NULL DEFAULT 'vi',
  admin_note TEXT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  KEY idx_orders_status (status, created_at),
  KEY idx_orders_phone (phone)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS inquiries (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  kind VARCHAR(20) NOT NULL DEFAULT 'contact',
  name VARCHAR(160) NOT NULL,
  phone VARCHAR(30) NOT NULL,
  email VARCHAR(190) NULL,
  company VARCHAR(190) NULL,
  province VARCHAR(120) NULL,
  product VARCHAR(255) NULL,
  quantity VARCHAR(120) NULL,
  message TEXT NULL,
  locale VARCHAR(5) NOT NULL DEFAULT 'vi',
  is_read TINYINT(1) NOT NULL DEFAULT 0,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  KEY idx_inq_read (is_read, created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS settings (
  `key` VARCHAR(80) NOT NULL PRIMARY KEY,
  `value` MEDIUMTEXT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS media (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  filename VARCHAR(255) NOT NULL,
  mime VARCHAR(80) NOT NULL,
  size INT UNSIGNED NOT NULL,
  data LONGBLOB NOT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Login/cart sessions (same layout express-mysql-session creates), so a reset or a fresh
-- database never leaves the running site without its session table.
CREATE TABLE IF NOT EXISTS sessions (
  session_id VARCHAR(128) COLLATE utf8mb4_bin NOT NULL,
  expires INT(11) UNSIGNED NOT NULL,
  data MEDIUMTEXT COLLATE utf8mb4_bin,
  PRIMARY KEY (session_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- CRM: one row per customer (keyed by normalised phone), built from orders + inquiries and edited in /admin/customers
CREATE TABLE IF NOT EXISTS customers (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  phone VARCHAR(20) NOT NULL UNIQUE,
  name VARCHAR(160) NOT NULL DEFAULT '',
  email VARCHAR(190) NULL,
  company VARCHAR(190) NULL,
  province VARCHAR(120) NULL,
  address VARCHAR(255) NULL,
  type VARCHAR(20) NOT NULL DEFAULT 'ho-nuoi',
  stage VARCHAR(20) NOT NULL DEFAULT 'moi',
  tags VARCHAR(255) NULL,
  species VARCHAR(120) NULL,
  pond_area VARCHAR(80) NULL,
  stock_date DATE NULL,
  next_call DATE NULL,
  note TEXT NULL,
  source VARCHAR(40) NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  KEY idx_cus_stage (stage),
  KEY idx_cus_call (next_call)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS customer_notes (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  customer_id INT UNSIGNED NOT NULL,
  kind VARCHAR(20) NOT NULL DEFAULT 'note',
  body TEXT NOT NULL,
  author VARCHAR(120) NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  KEY idx_cn_customer (customer_id, created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS courts (
	id			INTEGER PRIMARY KEY,
	parent_id	INTEGER REFERENCES courts(id),
	name		TEXT NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS cases (
	id 					INTEGER PRIMARY KEY,
	court_id			INTEGER NOT NULL REFERENCES courts(id),
	case_type			TEXT NOT NULL,
	case_number			TEXT NOT NULL,
	case_name			TEXT NOT NULL,
	filed_at			TEXT NOT NULL,
	plaintiff			TEXT NOT NULL,
	plaintiff_lawyer	TEXT,
	defendant			TEXT NOT NULL,
	defendant_lawyer	TEXT,
	created_at			TEXT DEFAULT CURRENT_TIMESTAMP,
	updated_at			TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS hearings (
	id 								INTEGER PRIMARY KEY,
	case_id							INTEGER NOT NULL REFERENCES cases(id) ON DELETE CASCADE,
	hearing_date					TEXT NOT NULL,
	hearing_time					TEXT NOT NULL,
	plaintiff_attended				BOOLEAN,
	plaintiff_no_state				BOOLEAN,
	plaintiff_not_attended			BOOLEAN,
	defendant_attended				BOOLEAN,
	defendant_no_state				BOOLEAN,
	defendant_not_attended			BOOLEAN,
	plaintiff_lawyer_attended		BOOLEAN,
	plaintiff_lawyer_no_state		BOOLEAN,
	plaintiff_lawyer_not_attended	BOOLEAN,
	defendant_lawyer_attended		BOOLEAN,
	defendant_lawyer_no_state		BOOLEAN,
	defendant_lawyer_not_attended	BOOLEAN,
	created_at						TEXT DEFAULT CURRENT_TIMESTAMP,
	updated_at						TEXT DEFAULT CURRENT_TIMESTAMP		
);

CREATE TABLE IF NOT EXISTS todos (
	id					INTEGER PRIMARY KEY,
	case_id				INTEGER NOT NULL REFERENCES cases(id) ON DELETE CASCADE,
	hearing_id			INTEGER NOT NULL REFERENCES hearings(id) ON DELETE CASCADE,
	content				TEXT NOT NULL,
	due_date			TEXT NOT NULL,
	is_done				BOOLEAN NOT NULL,
	created_at			TEXT DEFAULT CURRENT_TIMESTAMP,
	updated_at			TEXT DEFAULT CURRENT_TIMESTAMP	
);

CREATE TABLE IF NOT EXISTS memos (
	id 					INTEGER PRIMARY KEY,
	case_id				INTEGER NOT NULL REFERENCES cases(id) ON DELETE CASCADE,
	section_type		TEXT NOT NULL,
	hearing_id			INTEGER REFERENCES hearings(id) ON DELETE CASCADE,
	contents			TEXT,
	created_at			TEXT DEFAULT CURRENT_TIMESTAMP,
	updated_at			TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS flow_nodes (
    id          INTEGER PRIMARY KEY,
    memo_id     INTEGER NOT NULL REFERENCES memos(id) ON DELETE CASCADE,
    para_id     TEXT UNIQUE,
    party       TEXT NOT NULL,
    category    TEXT NOT NULL,
	parent_id		INTEGER REFERENCES flow_nodes(id)
);

CREATE TABLE IF NOT EXISTS flow_edges (
    id				INTEGER PRIMARY KEY,
	memo_id			INTEGER NOT NULL REFERENCES memos(id) ON DELETE CASCADE,
    source_id       INTEGER NOT NULL REFERENCES flow_nodes(id),
    target_id       INTEGER NOT NULL REFERENCES flow_nodes(id),
	label			TEXT
);

CREATE TABLE IF NOT EXISTS case_overview (
	id				INTEGER PRIMARY KEY,
	case_id			INTEGER NOT NULL REFERENCES cases(id) ON DELETE CASCADE,
	claim_type		TEXT NOT NULL,
	claim			TEXT,
	decision		TEXT,
	result			TEXT
);
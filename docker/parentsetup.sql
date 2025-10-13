INSERT INTO parent_user (username, password_hash)
VALUES ('guest_parent', 'dummy_hash')  -- password is irrelevant here
ON CONFLICT (username) DO NOTHING;

INSERT INTO child_profile (parent_id, display_name)
SELECT parent_id, 'TestChild'
FROM parent_user
WHERE username = 'guest_parent'
ON CONFLICT (parent_id, display_name) DO NOTHING;
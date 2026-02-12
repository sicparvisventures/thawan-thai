-- =====================================================
-- SEED DATA: CATEGORIES
-- =====================================================

INSERT INTO categories (id, name, sort_order, is_active) VALUES
('cat-1', 'Voorgerechten', 1, true),
('cat-2', 'Thaise salades', 2, true),
('cat-3', 'Soepen', 3, true),
('cat-4', 'Noedelsoepen', 4, true),
('cat-5', 'Eénpansgerechten (rijst)', 5, true),
('cat-6', 'Noedelgerechten', 6, true),
('cat-7', 'Kip (met rijst)', 7, true),
('cat-8', 'Varkensvlees (met rijst)', 8, true),
('cat-9', 'Rundvlees (met rijst)', 9, true),
('cat-10', 'Eend (met rijst)', 10, true),
('cat-11', 'Scampi''s (met rijst)', 11, true),
('cat-12', 'Vis (met rijst)', 12, true),
('cat-13', 'Zeevruchten (met rijst)', 13, true),
('cat-14', 'Curry''s (met rijst)', 14, true),
('cat-15', 'Vegetarische noedelgerechten', 15, true),
('cat-16', 'Vegetarische menu''s (met rijst)', 16, true),
('cat-17', 'Extra''s', 17, true),
('cat-18', 'Dranken', 18, true)
ON CONFLICT (id) DO NOTHING;

-- =====================================================
-- SEED DATA: MENU ITEMS (First 50 items as example)
-- Full menu would be imported via admin or API
-- =====================================================

INSERT INTO menu_items (category_id, number, name, description, price, is_vegetarian, is_spicy, spicy_level, allergens, is_available, sort_order) VALUES
-- VOORGERECHTEN
('cat-1', '1', 'kipsaté: saté kai (4 stuks)', 'kippenhaassaté gemarineerd in Thaise kruiden, met rauwe groentegarnituur en een apart pindasausje', 9.95, false, false, 0, ARRAY['pinda', 'soja'], true, 1),
('cat-1', '2', 'dim sum (4 stuks)', 'gefrituurde vidé van wontondeeg gevuld met een mengeling van gehakt en Thaise kruiden plus een apart Thawan-dipsausje', 9.95, false, false, 0, ARRAY['gluten', 'ei'], true, 2),
('cat-1', '3', 'po pear (4 stuks)', 'loempia (springrol) gevuld met o.a. vleesgehakt, glasnoedels en een groentemix, plus een apart Thawan-dipsausje', 9.95, false, false, 0, ARRAY['gluten'], true, 3),
('cat-1', '4', 'scampi: koeng hom pha (5 stuks)', 'gepaneerde scampi plus een apart Thawan-dipsausje', 9.95, false, false, 0, ARRAY['schaaldieren', 'gluten'], true, 4),
('cat-1', '5', 'assortiment : Thawan luommi ( 3 x 2 stuks)', 'assortiment saté kai, po pear en koeng hom pha , met 2 Thawan-dipsausjes', 13.95, false, false, 0, ARRAY['pinda', 'schaaldieren', 'gluten'], true, 5),
('cat-1', '6', 'viskoekje : pla thod man (4 stuks)', 'viskoekje bereid met rode curry, pijpajuin en Thaise kruiden plus een apart pikant chilidipsausje', 9.95, false, true, 1, ARRAY['vis'], true, 6),

-- THAISE SALADES
('cat-2', '7', 'Thaise salade: Yam woon sen', 'pittig glasnoedelgerecht met fijngehakt gebakken varkensvlees en o.a. scampi, sjalot, koriander, verse chili''s en pinda''s', 16.95, false, true, 2, ARRAY['schaaldieren', 'pinda'], true, 1),
('cat-2', '8', 'Thaise rundvleessalade : Yam nua', 'pittig gerecht van fijngesneden gegrild rundvlees, exotische kruiden, citroenkruid, koriander, sjalot, verse chili''s, pinda''s met sla en tomaat', 17.95, false, true, 2, ARRAY['pinda'], true, 2),
('cat-2', '9', 'Thaise zeevruchtensalade: Yam thalé', 'pittige zeevruchtensalademet glasnoedels, sjalot, koriander, limoen, chili''s en pinda''s', 19.95, false, true, 2, ARRAY['schaaldieren', 'vis', 'pinda'], true, 3),
('cat-2', '10', 'laab: lap kai', 'Pittig gerecht op basis van fijngehakt gebakken kip, chili, limoen, koriander, pijpajuin, sjalot, munt en Thaise kruiden', 17.95, false, true, 2, ARRAY[]::text[], true, 4),
('cat-2', '11', 'laab: lap pet', 'Pittig gerecht op basis van fijngehakt gebakken eendenborstfilet, chili, limoen, koriander, pijpajuin, sjalot, munt en Thaise kruiden', 19.95, false, true, 2, ARRAY[]::text[], true, 5),

-- SOEPEN
('cat-3', '12', 'klare soep Thawan', 'milde, heldere groentesoep met kipfiletsneetjes en glasnoedels', 8.95, false, false, 0, ARRAY[]::text[], true, 1),
('cat-3', '13', 'klare soep: Kiaw nam', 'milde, heldere groentesoep met ravioli en wontonblaadjes gevuld met vleesgehaktmengeling', 8.95, false, false, 0, ARRAY['gluten'], true, 2),
('cat-3', '14', 'kokos-limoensoep: Tom kha kai', 'romige soep met kipfiletstukjes, klaargemaakt met kokosmelk, galanga, gember, koriander, limoen, champignons en tomaat', 8.95, false, false, 0, ARRAY[]::text[], true, 3),
('cat-3', '15', 'pikante soep: Tom yam kai', 'pikantzure kippensoep met o.a. citroenkruid, chili''s, galanga, gember, citroengras, tomaat, en champignons', 8.95, false, true, 2, ARRAY[]::text[], true, 4),
('cat-3', '16', 'pikante soep: Tom yam koong', 'pikant-zure scampisoep met o.a citroenkruid, chili''s, galanga, koriander, gember, citroengras, tomaat en champignons', 9.95, false, true, 2, ARRAY['schaaldieren'], true, 5),
('cat-3', '17', 'rijstsoep: Kaw tom kai', 'milde, heldere rijstsoep met stukjes kipfilet en groenten, op smaak gebracht met Thaise kruiden', 8.95, false, false, 0, ARRAY[]::text[], true, 6),

-- NOEDELSOEPEN
('cat-4', '18', 'zachte noedelsoep: Khoetiow nam kai', 'milde noedelsoep met reepjes kipfilet en Thaise kruiden', 10.95, false, false, 0, ARRAY['gluten'], true, 1),
('cat-4', '19', 'pikante noedelsoep: Khoetiow tom yam kai', 'pikante noedelsoep met reepjes kipfilet en Thaise kruiden', 10.95, false, true, 2, ARRAY['gluten'], true, 2),

-- EÉNPANSGERECHTEN
('cat-5', '20', 'gebakken rijst: Khao pad kai', 'roergebakken rijst met kipfilet, fijne groentjes en ei', 15.95, false, false, 0, ARRAY['ei'], true, 1),
('cat-5', '21', 'gebakken rijst: Khao pad moe', 'roergebakken rijst met varkensfilet, fijne groentjes en ei', 15.95, false, false, 0, ARRAY['ei'], true, 2),
('cat-5', '22', 'gebakken rijst: Khao pad koeng', 'roergebakken rijst met scampi''s, fijne groentjes en ei', 17.95, false, false, 0, ARRAY['schaaldieren', 'ei'], true, 3),

-- NOEDELGERECHTEN
('cat-6', '23', 'Pad Thai kai', 'thaise noedels met kipfilet, ei, tofu, sojascheuten, gebakken uitjes en pindakruimels', 16.95, false, false, 0, ARRAY['ei', 'pinda', 'soja'], true, 1),
('cat-6', '24', 'Pad Thai moe', 'thaise noedels met varkensfilet, ei, tofu, sojascheuten, gebakken uitjes en pindakruimels', 16.95, false, false, 0, ARRAY['ei', 'pinda', 'soja'], true, 2),
('cat-6', '25', 'Pad Thai koeng', 'thaise noedels met scampi''s, ei, tofu, sojascheuten, gebakken uitjes en pindakruimels', 18.95, false, false, 0, ARRAY['schaaldieren', 'ei', 'pinda', 'soja'], true, 3),

-- KIP (met rijst) - Sample
('cat-7', '29', 'Kai tod kratiém prick Thai', 'fijngesneden gebakken kipfilet bereid met knoflook en zwarte peper, bestrooid met sesamzaadjes, verse koriander; met groentegarnituur', 17.95, false, false, 0, ARRAY['sesam'], true, 1),
('cat-7', '30', 'Pad priawaan kai', 'kipfilet bereid in een fijne zoetzure saus met o.a. ananas, tomaat, babymais en seizoensgroenten', 17.95, false, false, 0, ARRAY[]::text[], true, 2),
('cat-7', '37', 'Kai pad prick', 'gebakken kipfilet in een pikante saus op basis van chili''s en zoete basilicum, met een rijke groentemix', 17.95, false, true, 2, ARRAY[]::text[], true, 9),

-- CURRY'S - Sample
('cat-14', '92', 'Khaeng khiawan kai', 'kipfilet in een saus op basis van groene curry met o.a. kokosmelk, bamboe, Thaise aubergines, paprika en zoete Thaise basilicum', 17.95, false, true, 2, ARRAY[]::text[], true, 12),
('cat-14', '95', 'Khaeng kai', 'kipfilet in een saus op basis van rode curry en kokosmelk, met o.a. bamboe, paprika, Thaise aubergines en zoete basilicum', 17.95, false, true, 2, ARRAY[]::text[], true, 15),

-- VEGETARISCH - Sample
('cat-15', '103', 'Pad Thai tahu (Thawan Thai style)', 'noedels met o.a. (ei) en tofu en fijne groentjes, sojascheuten, gebakken uitjes en pindakruimels', 17.95, true, false, 0, ARRAY['ei', 'pinda', 'soja'], true, 1),
('cat-16', '127', 'Khaeng tahu', 'gebakken tofu in een saus op basis vanrode curry en kokosmelk, met o.a. bamboe, paprika, Thaise aubergines en zoete basilicum', 17.95, true, true, 2, ARRAY['soja'], true, 14),

-- EXTRA'S
('cat-17', 'x 1', 'extra portie gestoomde rijst', 'extra portie gestoomde Thaise Jasmijnrijst (500cc) bij een hoofdgerecht', 3.95, true, false, 0, ARRAY[]::text[], true, 1),
('cat-17', 'x 8', 'zakje verse kroepoek', 'zakje zelfgemaakte krokante kroepoekchips (mild & pikant), bevat garnaal.', 3.95, false, false, 0, ARRAY['schaaldieren'], true, 8),

-- DRANKEN
('cat-18', NULL, 'water', 'plat / bruisend', 1.90, true, false, 0, ARRAY[]::text[], true, 1),
('cat-18', NULL, 'frisdrank', 'gekoelde blikjes: Cola (zero), Sprite, Fanta, Ice Tea, Gini, Schweppes,...', 2.20, true, false, 0, ARRAY[]::text[], true, 2),
('cat-18', NULL, 'Singha (zacht Thais bier, 33cl)', '', 2.90, true, false, 0, ARRAY['gluten'], true, 5)
ON CONFLICT DO NOTHING;

-- =====================================================
-- NOTE: Full menu import
-- =====================================================
-- The complete menu with 130+ items should be imported via:
-- 1. Admin panel "Import Menu" feature (to be built)
-- 2. Or by running the full seed script from the existing menu.ts data
-- 
-- This seed file contains a representative sample for testing.


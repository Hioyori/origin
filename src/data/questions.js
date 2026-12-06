// ORIGIN — ANATOMY QUESTION DATABASE
// 80 questions across 8 body systems

const bank = {
  Skeletal: [
    ['Easy', 'How many bones are typically in an adult human skeleton?', '206', '106', '306', '260', 'The typical adult skeleton contains 206 bones.'],
    ['Easy', 'Which is the longest bone in the human body?', 'Femur', 'Tibia', 'Radius', 'Humerus', 'The femur is the thigh bone and the longest human bone.'],
    ['Easy', 'Which structure protects the brain?', 'Skull', 'Pelvis', 'Sternum', 'Scapula', 'The skull surrounds and protects the brain.'],
    ['Easy', 'What is the kneecap called?', 'Patella', 'Fibula', 'Ulna', 'Clavicle', 'The patella protects the front of the knee joint.'],
    ['Medium', 'Which bone is commonly called the collarbone?', 'Clavicle', 'Scapula', 'Sternum', 'Radius', 'The clavicle connects the shoulder region to the trunk.'],
    ['Medium', 'Which cells break down bone tissue?', 'Osteoclasts', 'Osteoblasts', 'Neurons', 'Myocytes', 'Osteoclasts resorb bone during remodeling.'],
    ['Medium', 'Which tissue produces most blood cells?', 'Red bone marrow', 'Cartilage', 'Tendon', 'Yellow bone marrow', 'Red bone marrow is a major site of blood cell production.'],
    ['Hard', 'Which vertebra is called the atlas?', 'C1', 'C2', 'T1', 'L1', 'The first cervical vertebra supports the skull.'],
    ['Hard', 'Which bone contains the foramen magnum?', 'Occipital bone', 'Frontal bone', 'Temporal bone', 'Parietal bone', 'The foramen magnum allows passage between the brainstem and spinal cord.'],
    ['Hard', 'Which joint connects the two pubic bones?', 'Pubic symphysis', 'Hip joint', 'Sacroiliac joint', 'Knee joint', 'The pubic symphysis is a cartilaginous joint.'],
  ],

  Muscular: [
    ['Easy', 'Which muscle helps bend the elbow?', 'Biceps brachii', 'Triceps brachii', 'Gluteus maximus', 'Gastrocnemius', 'The biceps brachii contributes to elbow flexion.'],
    ['Easy', 'Which muscle is primarily responsible for breathing?', 'Diaphragm', 'Deltoid', 'Trapezius', 'Biceps', 'The diaphragm contracts during inhalation.'],
    ['Easy', 'Which muscle type is found in the heart?', 'Cardiac muscle', 'Skeletal muscle', 'Smooth muscle', 'Voluntary muscle', 'Cardiac muscle produces the contractions of the heart.'],
    ['Easy', 'Which structures connect muscles to bones?', 'Tendons', 'Ligaments', 'Nerves', 'Arteries', 'Tendons transmit muscular force to bones.'],
    ['Medium', 'Which muscle extends the elbow?', 'Triceps brachii', 'Biceps brachii', 'Masseter', 'Sartorius', 'The triceps brachii is a primary elbow extensor.'],
    ['Medium', 'Which muscle group extends the knee?', 'Quadriceps', 'Hamstrings', 'Rotator cuff', 'Abdominals', 'The quadriceps femoris extends the knee.'],
    ['Medium', 'Which muscle is important for chewing?', 'Masseter', 'Deltoid', 'Soleus', 'Trapezius', 'The masseter elevates the mandible during chewing.'],
    ['Hard', 'What is the basic contractile unit of striated muscle?', 'Sarcomere', 'Neuron', 'Alveolus', 'Nephron', 'Sarcomeres contain organized actin and myosin filaments.'],
    ['Hard', 'Which protein binds calcium during skeletal muscle contraction?', 'Troponin', 'Keratin', 'Collagen', 'Elastin', 'Calcium binds troponin C to help initiate contraction.'],
    ['Hard', 'Which rotator cuff muscle initiates shoulder abduction?', 'Supraspinatus', 'Subscapularis', 'Teres major', 'Pectoralis major', 'The supraspinatus assists the initial phase of shoulder abduction.'],
  ],

  Nervous: [
    ['Easy', 'Which organ is the main control center of the nervous system?', 'Brain', 'Heart', 'Liver', 'Kidney', 'The brain processes information and coordinates many body functions.'],
    ['Easy', 'What is the main signaling cell of the nervous system?', 'Neuron', 'Platelet', 'Osteocyte', 'Red blood cell', 'Neurons transmit electrical and chemical signals.'],
    ['Easy', 'Which structure connects the brain with many peripheral nerves?', 'Spinal cord', 'Femur', 'Trachea', 'Aorta', 'The spinal cord carries signals between the brain and body.'],
    ['Easy', 'Which brain region is important for balance?', 'Cerebellum', 'Pituitary gland', 'Retina', 'Thalamus', 'The cerebellum coordinates balance and movement.'],
    ['Medium', 'Which division controls many involuntary body functions?', 'Autonomic nervous system', 'Somatic nervous system', 'Skeletal system', 'Sensory cortex', 'The autonomic system regulates functions such as heart rate.'],
    ['Medium', 'What insulates many nerve axons?', 'Myelin', 'Cartilage', 'Hemoglobin', 'Calcium', 'Myelin increases the speed of nerve signal conduction.'],
    ['Medium', 'Which cerebral lobe primarily processes vision?', 'Occipital', 'Frontal', 'Parietal', 'Temporal', 'The occipital lobe contains the primary visual cortex.'],
    ['Hard', 'Which cranial nerve carries visual information?', 'Optic nerve', 'Vagus nerve', 'Facial nerve', 'Olfactory nerve', 'The optic nerve is cranial nerve II.'],
    ['Hard', 'Which neurotransmitter acts at skeletal neuromuscular junctions?', 'Acetylcholine', 'Insulin', 'Melatonin', 'Thyroxine', 'Motor neurons release acetylcholine to activate skeletal muscle.'],
    ['Hard', 'Which structure connects the cerebral hemispheres?', 'Corpus callosum', 'Medulla', 'Pons', 'Pituitary gland', 'The corpus callosum contains fibers connecting the hemispheres.'],
  ],

  Circulatory: [
    ['Easy', 'Which organ pumps blood?', 'Heart', 'Brain', 'Liver', 'Lungs', 'The heart pumps blood through the circulatory system.'],
    ['Easy', 'How many chambers does the human heart have?', '4', '2', '3', '6', 'The heart contains two atria and two ventricles.'],
    ['Easy', 'Which blood cells carry most oxygen?', 'Red blood cells', 'Platelets', 'White blood cells', 'Neurons', 'Red blood cells contain oxygen-binding hemoglobin.'],
    ['Easy', 'Which vessels carry blood away from the heart?', 'Arteries', 'Veins', 'Lymph nodes', 'Bronchi', 'Arteries carry blood away from the heart.'],
    ['Medium', 'Which is the largest artery?', 'Aorta', 'Carotid artery', 'Radial artery', 'Femoral artery', 'The aorta distributes blood from the left ventricle.'],
    ['Medium', 'Which chamber pumps blood to the lungs?', 'Right ventricle', 'Left ventricle', 'Right atrium', 'Left atrium', 'The right ventricle pumps blood into the pulmonary circulation.'],
    ['Medium', 'Which blood components help form clots?', 'Platelets', 'Neurons', 'Osteocytes', 'Adipocytes', 'Platelets participate in blood clot formation.'],
    ['Hard', 'What is the natural pacemaker of the heart?', 'SA node', 'AV valve', 'Aorta', 'Mitral valve', 'The sinoatrial node normally initiates the heartbeat.'],
    ['Hard', 'Which valve separates the left atrium and left ventricle?', 'Mitral valve', 'Tricuspid valve', 'Pulmonary valve', 'Aortic valve', 'The mitral valve controls flow between the left heart chambers.'],
    ['Hard', 'Which vessels directly supply the heart muscle?', 'Coronary arteries', 'Pulmonary veins', 'Venae cavae', 'Carotid arteries', 'Coronary arteries supply oxygenated blood to the myocardium.'],
  ],

  Respiratory: [
    ['Easy', 'Which organs perform most respiratory gas exchange?', 'Lungs', 'Kidneys', 'Liver', 'Stomach', 'The lungs exchange oxygen and carbon dioxide.'],
    ['Easy', 'What is the windpipe called?', 'Trachea', 'Esophagus', 'Aorta', 'Ureter', 'The trachea conducts air toward the bronchi.'],
    ['Easy', 'Which gas is required for aerobic respiration?', 'Oxygen', 'Helium', 'Nitrogen', 'Argon', 'Oxygen supports aerobic cellular energy production.'],
    ['Easy', 'Which structure contains the vocal folds?', 'Larynx', 'Bronchus', 'Alveolus', 'Diaphragm', 'The vocal folds are located in the larynx.'],
    ['Medium', 'Where does most gas exchange occur in the lungs?', 'Alveoli', 'Trachea', 'Larynx', 'Nasal cavity', 'Alveoli provide a thin surface for gas exchange.'],
    ['Medium', 'How many lobes does the right lung normally have?', '3', '2', '4', '5', 'The right lung has superior, middle and inferior lobes.'],
    ['Medium', 'Which structure helps prevent food entering the airway?', 'Epiglottis', 'Pleura', 'Alveolus', 'Nasal septum', 'The epiglottis helps protect the airway during swallowing.'],
    ['Hard', 'Which cells produce pulmonary surfactant?', 'Type II pneumocytes', 'Type I pneumocytes', 'Red blood cells', 'Neurons', 'Type II pneumocytes produce surfactant to reduce surface tension.'],
    ['Hard', 'What is the ridge at the tracheal bifurcation called?', 'Carina', 'Hilum', 'Glottis', 'Pleura', 'The carina lies where the trachea divides into the main bronchi.'],
    ['Hard', 'Which membrane directly covers the lung surface?', 'Visceral pleura', 'Parietal pleura', 'Pericardium', 'Peritoneum', 'The visceral pleura adheres to the lung surface.'],
  ],

  Digestive: [
    ['Easy', 'Which organ produces bile?', 'Liver', 'Stomach', 'Heart', 'Brain', 'The liver produces bile to assist fat digestion.'],
    ['Easy', 'Where does digestion begin?', 'Mouth', 'Stomach', 'Colon', 'Rectum', 'Mechanical and chemical digestion begin in the mouth.'],
    ['Easy', 'Which organ stores bile?', 'Gallbladder', 'Pancreas', 'Spleen', 'Kidney', 'The gallbladder stores and concentrates bile.'],
    ['Easy', 'Which tube carries food to the stomach?', 'Esophagus', 'Trachea', 'Ureter', 'Bronchus', 'The esophagus transports swallowed food to the stomach.'],
    ['Medium', 'Where are most nutrients absorbed?', 'Small intestine', 'Stomach', 'Esophagus', 'Rectum', 'The small intestine provides a large absorptive surface.'],
    ['Medium', 'Which enzyme begins starch digestion in the mouth?', 'Amylase', 'Pepsin', 'Lipase', 'Trypsin', 'Salivary amylase begins breaking down starch.'],
    ['Medium', 'What is the first part of the small intestine?', 'Duodenum', 'Ileum', 'Jejunum', 'Cecum', 'The duodenum receives stomach contents and digestive secretions.'],
    ['Hard', 'Which stomach cells secrete hydrochloric acid?', 'Parietal cells', 'Chief cells', 'Goblet cells', 'Beta cells', 'Parietal cells produce hydrochloric acid and intrinsic factor.'],
    ['Hard', 'Which vessel carries nutrient-rich blood from the intestines to the liver?', 'Hepatic portal vein', 'Aorta', 'Pulmonary artery', 'Superior vena cava', 'The hepatic portal vein transports absorbed nutrients to the liver.'],
    ['Hard', 'Which enzyme activates trypsinogen in the small intestine?', 'Enteropeptidase', 'Amylase', 'Pepsin', 'Lactase', 'Enteropeptidase initiates conversion of trypsinogen into trypsin.'],
  ],

  Urinary: [
    ['Easy', 'Which organs produce urine?', 'Kidneys', 'Lungs', 'Heart', 'Liver', 'The kidneys filter blood and produce urine.'],
    ['Easy', 'Where is urine stored?', 'Urinary bladder', 'Stomach', 'Gallbladder', 'Pancreas', 'The urinary bladder stores urine before elimination.'],
    ['Easy', 'Which tubes carry urine from kidneys to the bladder?', 'Ureters', 'Urethra', 'Arteries', 'Bronchi', 'The ureters transport urine to the bladder.'],
    ['Easy', 'Which tube carries urine out of the body?', 'Urethra', 'Ureter', 'Esophagus', 'Trachea', 'The urethra allows urine to leave the bladder and body.'],
    ['Medium', 'What is the functional unit of the kidney?', 'Nephron', 'Neuron', 'Alveolus', 'Sarcomere', 'Nephrons filter blood and modify the filtrate.'],
    ['Medium', 'Which structure initially filters blood in a nephron?', 'Glomerulus', 'Ureter', 'Renal pelvis', 'Collecting duct', 'The glomerulus is a network of filtering capillaries.'],
    ['Medium', 'Which hormone increases water reabsorption in collecting ducts?', 'ADH', 'Insulin', 'Melatonin', 'Glucagon', 'ADH helps the kidneys conserve water.'],
    ['Hard', 'Which nephron segment normally reabsorbs most filtered water?', 'Proximal convoluted tubule', 'Distal convoluted tubule', 'Collecting duct', 'Ascending loop of Henle', 'The proximal tubule reabsorbs most filtered water and solutes.'],
    ['Hard', 'Which kidney cells release renin?', 'Juxtaglomerular cells', 'Podocytes', 'Goblet cells', 'Chief cells', 'Juxtaglomerular cells release renin to help regulate blood pressure.'],
    ['Hard', 'Which capillary structure is surrounded by Bowman’s capsule?', 'Glomerulus', 'Vasa recta', 'Renal vein', 'Renal pelvis', 'Bowman’s capsule collects filtrate from the glomerulus.'],
  ],

  Endocrine: [
    ['Easy', 'Which hormone lowers blood glucose?', 'Insulin', 'Glucagon', 'Adrenaline', 'Melatonin', 'Insulin promotes glucose uptake and storage.'],
    ['Easy', 'Which gland is located in the front of the neck?', 'Thyroid', 'Pineal', 'Adrenal', 'Pituitary', 'The thyroid lies in the anterior neck.'],
    ['Easy', 'Which glands sit above the kidneys?', 'Adrenal glands', 'Salivary glands', 'Thyroid gland', 'Pineal gland', 'The adrenal glands are located above the kidneys.'],
    ['Easy', 'Which hormone helps regulate sleep timing?', 'Melatonin', 'Insulin', 'Glucagon', 'Aldosterone', 'Melatonin contributes to circadian rhythm regulation.'],
    ['Medium', 'Which gland releases growth hormone?', 'Anterior pituitary', 'Thyroid', 'Pineal', 'Adrenal medulla', 'The anterior pituitary produces growth hormone.'],
    ['Medium', 'Which pancreatic cells produce insulin?', 'Beta cells', 'Alpha cells', 'Chief cells', 'Parietal cells', 'Pancreatic beta cells secrete insulin.'],
    ['Medium', 'Which hormone raises blood glucose during fasting?', 'Glucagon', 'Insulin', 'Melatonin', 'Calcitonin', 'Glucagon stimulates glucose release from the liver.'],
    ['Hard', 'Which adrenal cortex layer primarily produces aldosterone?', 'Zona glomerulosa', 'Zona fasciculata', 'Zona reticularis', 'Adrenal medulla', 'The zona glomerulosa produces mineralocorticoids.'],
    ['Hard', 'Which hormone stimulates thyroid hormone production?', 'TSH', 'ACTH', 'FSH', 'ADH', 'Thyroid-stimulating hormone acts on the thyroid gland.'],
    ['Hard', 'Which hormone is a major regulator of blood calcium?', 'Parathyroid hormone', 'Melatonin', 'Insulin', 'Prolactin', 'Parathyroid hormone helps raise blood calcium levels.'],
  ],
};

export const questions = Object.entries(bank).flatMap(
  ([system, items]) =>
    items.map((item, index) => ({
      id: `${system}-${index + 1}`,
      system,
      difficulty: item[0],
      question: item[1],
      answer: item[2],
      options: item.slice(2, 6),
      explanation: item[6],
    }))
);
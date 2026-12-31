ServerEvents.recipes(event => {
	//if (!Platform.isLoaded('botania')) { return; }

//--------------------------
// Recipe Methods
//--------------------------
if (true) {
	let m = {};
	
	// Recipe Class
	m.recipes = (function() {
		let obj = {};
		
		// Just Dire Things: Goo Transmutation Recipe
		obj.JDTGooRecipe = function(event, recipeName, input, output, tierRequired, time) {
			if (time === undefined) time = 600;
			event.custom({
				type: 'justdirethings:goospread',
				craftingDuration: time,
				id: recipeName,
				input: {
					Name: input
				},
				output: {
					Name: output,
				},
				'tierRequirement': tierRequired
			});
		}
		
	// Create Recipes
		obj.create = (function() {
			let obj = {};
			
			obj.MillingRecipe = function(event, recipeName, input, output, time) {
				if (time === undefined) time = 50;
				event.custom({
					type: 'create:milling',
					id: recipeName,
					ingredients: input,
					processing_time: time,
					results: output
				});
			}
			obj.CrushingRecipe = function(event, recipeName, input, output, time) {
				if (time === undefined) time = 250;
				event.custom({
					type: 'create:crushing',
					id: recipeName,
					ingredients: input,
					processing_time: time,
					results: output
				})
			}
			obj.DeployingRecipe = function(event, recipeName, input, output, loseItem) {
				if (loseItem === undefined) loseItem = false;
				event.custom({
					type: 'create:deploying',
					id: recipeName,
					ingredients: input,
					results: output,
					keep_held_item: !loseItem
				})
			}
			obj.CompactingRecipe = function(event, recipeName, input, output) {
				//if (heated === undefined) heated = false;
				event.custom({
					type: 'create:compacting',
					id: recipeName,
					ingredients: input,
					results: output
				});
			}
			obj.MixingRecipe = function(event, recipeName, input, output, heated) {
				if (heated === undefined) heated = 0;
				
				if (heated == 1) {
					event.custom({
						type: 'create:mixing',
						id: recipeName,
						heat_requirement: "heated",
						ingredients: input,
						results: output
					});
					return;
				} else if (heated == 2) {
					event.custom({
						type: 'create:mixing',
						id: recipeName,
						heat_requirement: "superheated",
						ingredients: input,
						results: output
					});
					return;
				}
				
				event.custom({
					type: 'create:mixing',
					id: recipeName,
					ingredients: input,
					results: output
				});
			}
			obj.FillingRecipe = function(event, recipeName, input, output) {
				event.custom({
					type: 'create:filling',
					id: recipeName,
					ingredients: input,
					results: output
				});
			}
			
			return obj;
		})();	
		
	// Electricity
		(function(obj) {
			obj.ChargingRecipe = function(event, recipeName, input, output, energy, maxChargeRate) {
				if (energy === undefined) energy = 1000;
				if (maxChargeRate === undefined) maxChargeRate = 500;
				
				event.custom({
					type: 'createaddition:charging',
					id: recipeName,
					ingredients: [
						{ item: input }
					],
					results: [
						{ id: output }
					],
					energy: energy,
					max_charge_rate: maxChargeRate
				})
				
			}
			obj.EnergisingRecipe = function(event, recipeName, input, output, energy) {
				if (energy === undefined) energy = 1000;
				
				event.custom({
					type: 'create_new_age:energising',
					id: recipeName,
					energy_needed: energy,
					ingredients: [
						{ item: input }
					],
					results: [
						{ id: output }
					]
				})
			}
			
			return obj;
		})(obj.create);
		
	// Magic
		obj.magic = (function() {
			let obj = {};
			
			obj.ArsEnchantingRecipe = function(event, recipeName, input, primeInput, output, sourceCost) {
				if (sourceCost === undefined) sourceCost = 2000;
				
				event.custom({
					type: 'ars_nouveau:enchanting_apparatus',
					id: recipeName,
					keepNbtOfReagent: false,
					reagent: primeInput,
					pedestalItems: input,
					result: output,
					sourceCost: sourceCost
				})
			}
			obj.ArsImbueingRecipe = function(event, recipeName, input, output, sourceCost) {
				if (sourceCost === undefined) sourceCost = 500;
				
				event.custom({
					type: 'ars_nouveau:imbuement',
					id: recipeName,
					input: input,
					pedestalItems: [],
					output: output,
					source: sourceCost
				})
			}
			obj.ArsImbueingCatalystRecipe = function(event, recipeName, input, catalyst, output, sourceCost) {
				if (sourceCost === undefined) sourceCost = 500;
				
				event.custom({
					type: 'ars_nouveau:imbuement',
					id: recipeName,
					input: input,
					pedestalItems: catalyst,
					output: output,
					source: sourceCost
				})
			}
			obj.BotaniaManaInfusionRecipe = function(event, recipeName, input, output, manaCost) {
				if (manaCost === undefined) manaCost = 3000;
				
				event.custom({
					type: 'botania:mana_infusion',
					id: recipeName,
					input: input,
					output: output,
					mana: manaCost
				})
			}
			obj.BotaniaManaInfusionCatalystRecipe = function(event, recipeName, input, catalyst, output, manaCost) {
				if (manaCost === undefined) manaCost = 3000;
				
				event.custom({
					type: 'botania:mana_infusion',
					id: recipeName,
					input: input,
					catalyst: catalyst,
					output: output,
					mana: manaCost
				})
			}
			
			return obj;
		})();
		
	// Metalurgy
		obj.metallurgy = (function() {
			let obj = {};
			
			obj.AlloyingRecipe = function(event, recipeName, input, output, temperature) {
				if (temperature === undefined) temperature = 1000;
				
				event.custom({
					type: 'tconstruct:alloying',
					inputs: input,
					output: output,
					temperature: temperature
				}).id(recipeName);
			}
			obj.MeltingRecipe = function(event, recipeName, input, output, temperature, time) {
				if (temperature === undefined) temperature = 1000;
				if (time === undefined) time = 150;
				event.custom({
					"type": "tconstruct:melting",
					"ingredient": input,
					"result": output,
					"temperature": temperature,
					"time": time
				}).id(recipeName);
			}
			
			return obj;
		})();
		
		return obj;
	})();

//--------------------------
// Setup Recipes
//--------------------------

// JDT Goo Recipes
	(function(event) {
		// Amethyst to Quartz (Tier 1)
		m.recipes.JDTGooRecipe(event, 'jdt_amethyst_to_quartz', 'minecraft:amethyst_block', 'minecraft:quartz_block', 1)
		
		// Quartz to Certus (Tier 2)
		m.recipes.JDTGooRecipe(event, 'jdt_quartz_to_certus', 'minecraft:quartz_block', 'ae2:quartz_cluster', 2)
		
		// Budding Amethyst to Budding Certus (Tier 2)
		m.recipes.JDTGooRecipe(event, 'jdt_budding_amethyst_to_budding_certus', 'minecraft:budding_amethyst', 'ae2:flawless_budding_quartz', 2)
		
		// Holystone to Skystone (Tier 1)
		m.recipes.JDTGooRecipe(event, 'jdt_holystone_to_skystone', 'aether:holystone', 'ae2:sky_stone_block', 1)
		
	})(event);
	
// Add Milling recipes
	(function(event) {
		let input;
		let results;
		
		// Replace Sky Stone Milling Recipe
		event.remove({'id': 'create:milling/compat/ae2/sky_stone_block'});
		input = [
			{ 'item': 'ae2:sky_stone_block'}
		]
		results = [
			{ 'count': 1, 'id': 'ae2:sky_stone_block' },
			{ 'chance': 0.75, 'id': 'ae2:sky_dust' }
		]
		m.recipes.create.MillingRecipe(event, 'kubejs:milling_sky_stone_block', input, results)
		
		
	})(event);
	
// Add Crushing recipes
	(function(event) {
		
	})(event);
	
// Melting Recipes
	(function(event) {
		let input, results;
		// Add Melting Soul Sand Recipe
		// Soul Sand > Liquid Soul
		input 	= { 'item': 'minecraft:soul_sand' }
		results = { 'fluid': 'kubejs:liquid_soul', 'amount': 90 }
		m.recipes.metallurgy.MeltingRecipe(event, 'kubejs:melting_soul_sand_to_liquid_soul', input, results)
		// Soul Soil > Liquid Soul
		input 	= { 'item': 'minecraft:soul_soil' }
		results = { 'fluid': 'kubejs:liquid_soul', 'amount': 90 }
		m.recipes.metallurgy.MeltingRecipe(event, 'kubejs:melting_soul_soil_to_liquid_soul', input, results)
		
	})(event);
	
// Add Mixing recipes
	(function(event) {
		let input, results;
		// Volatile Sky Solution
		input = [
			{ 'item': 'ae2:sky_dust' },
			{ 'item': 'ae2:sky_dust' },
			{ 'item': 'ae2:sky_dust' },
			{ 'item': 'ae2:sky_dust' },
			{ 'type': 'neoforge:single', 'fluid': 'minecraft:water', 'amount': 500 }
		]
		results = [
			{ 'id': 'kubejs:volatile_sky_solution', 'amount': 500 }
		]
		m.recipes.create.MixingRecipe(event, 'kubejs:volatile_sky_solution', input, results);
		
		// Mix: 	Energized Glowstone and Certus Quartz
		// Heated:	false
		// Output: 	Charged Certus Quartz and Destablized Redstone
		input = [
			{ 'type': 'neoforge:single', 'fluid': 'hephaestus:molten_glowstone', 'amount': 90 },
			{ 'item': 'ae2:certus_quartz_crystal' },
		]
		results = [
			{ 'id': 'hephaestus:molten_redstone', 'amount': 90 },
			{ 'id': 'ae2:charged_certus_quartz_crystal' }
		]
		m.recipes.create.MixingRecipe(event, 'kubejs:mixing_charged_certus', input, results);
		
		// Mixing Charged Certus and Volatile Sky Solution into Destablized Redstone
		input = [
			{ 'item': 'ae2:charged_certus_quartz_crystal' },
			{ 'type': 'neoforge:single', 'fluid': 'kubejs:volatile_sky_solution', 'amount': 250 }
		]
		results = [
			{ 'id': 'ae2:certus_quartz_crystal' },
			{ 'id': 'hephaestus:molten_glowstone', 'amount': 180 }
		]
		m.recipes.create.MixingRecipe(event, 'kubejs:mixing_charged_certus_into_redstone', input, results);
		
		// Mix Energized Glowstone and Liquid Soul to make Molten Ender
		input = [
			{ 'type': 'neoforge:single', 'fluid': 'hephaestus:molten_glowstone', 'amount': 90 },
			{ 'type': 'neoforge:single', 'fluid': 'kubejs:liquid_soul', 'amount': 90 }
		]
		results = [
			{ 'id': 'hephaestus:molten_ender', 'amount': 45 }
		]
		m.recipes.create.MixingRecipe(event, 'kubejs:mixing_molten_ender', input, results);
		
		// Melt Redstone Dust into Destablized Redstone
		input = [
			{ 'item': 'minecraft:redstone' }
		]
		results = [
			{ 'id': 'hephaestus:molten_redstone', 'amount': 90 }
		]
		m.recipes.create.MixingRecipe(event, 'kubejs:mixing_molten_redstone_heated', input, results, 1);
		
		// Melt Glowstone Dust into Energized Glowstone
		input = [
			{ 'item': 'minecraft:glowstone_dust' }
		]
		results = [
			{ 'id': 'hephaestus:molten_glowstone', 'amount': 90 }
		]
		m.recipes.create.MixingRecipe(event, 'kubejs:mixing_molten_glowstone_heated', input, results, 1);
		
		// Melt Ender Pearl into Energized Glowstone
		input = [
			{ 'item': 'minecraft:ender_pearl' }
		]
		results = [
			{ 'id': 'hephaestus:molten_ender', 'amount': 90 }
		]
		m.recipes.create.MixingRecipe(event, 'kubejs:mixing_molten_ender_heated', input, results, 1);
		
		// Melt Soul Sand into Liquid Soul
		input = [
			{ 'item': 'minecraft:soul_sand' }
		]
		results = [
			{ 'id': 'kubejs:liquid_soul', 'amount': 90 }
		]
		m.recipes.create.MixingRecipe(event, 'kubejs:mixing_molten_liquid_soul_heated1', input, results, 1);
		// Melt Soul Soil into Liquid Soul
		input = [
			{ 'item': 'minecraft:soul_soil' }
		]
		results = [
			{ 'id': 'kubejs:liquid_soul', 'amount': 90 }
		]
		m.recipes.create.MixingRecipe(event, 'kubejs:mixing_molten_liquid_soul_heated2', input, results, 1);
		
		// Mix Certus and Redstone into Polished Rose Quartz
		input = [
			{ 'item': 'ae2:certus_quartz_crystal' },
			{ 'type': 'neoforge:single', 'fluid': 'hephaestus:molten_redstone', 'amount': 90 }
		]
		results = [
			{ 'id': 'create:polished_rose_quartz' }
		]
		m.recipes.create.MixingRecipe(event, 'kubejs:mixing_polished_rose_quartz', input, results);
		
		// New Ideas
		// Mix: 	Destablized Redstone and Liquid Mana
		// Output: 	Energized Glowstone
		
		// Mix: 	Liquid Mana and Iron
		// Output: 	Manasteel
		
		// Mix: 	Liquid Source and Copper
		// Output: 	Arcane Ingot
		
		// Mix: 	#MagicFluid (Liquid Mana or Liquid Source), Resonant Ender and #MagicIngot (Manasteel, or Arcane Ingot)
		// Output: 	Mithril Ingot
		// Remove irons:Mithril from worldgen
		
	})(event);
	
// Add Spouting recipes
	(function(event) {
		let input, results;
		// Fill Polished Rose Quartz with Molten Iron to make Electron Tube
		input = [
			{ 'item': 'create:polished_rose_quartz' },
			{ 'type': 'neoforge:single', 'fluid': 'hephaestus:molten_iron', 'amount': 10 }
		]
		results = [
			{ 'id': 'create:electron_tube' }
		]
		m.recipes.create.FillingRecipe(event, 'kubejs:mixing_', input, results);
		
		// Item: 	Copper Ingot
		// Spout: 	Liquid Source
		// Output: 	Arcane Ingot
		
		// Item: 	Iron Ingot
		// Spout: 	Liquid Mana
		// Output: 	Manasteel Ingot
		
		// Item: 	Glowstone Dust
		// Spout: 	Liquid Mana or Liquid Source
		// Output: 	Arcane Essence
		
	})(event);
	
// Add Compacting recipes
	(function(event) {
		let input, results;
		// Compacting into Sky Stone
		input = [
			{ 'type': 'neoforge:single', 'fluid': 'kubejs:volatile_sky_solution', 'amount': 1000 }
		]
		results = [
			{ 'id': 'ae2:sky_stone_block' },
		]
		m.recipes.create.CompactingRecipe(event, 'kubejs:compacting_sky_stone_block', input, results)
		
		
		// Compacting into Glowstone Dust
		input = [
			{ 'type': 'neoforge:single', 'fluid': 'hephaestus:molten_glowstone', 'amount': 90 }
		]
		results = [
			{ 'id': 'minecraft:glowstone_dust' },
		]
		m.recipes.create.CompactingRecipe(event, 'kubejs:compacting_glowstone_dust', input, results)
		
		// Compacting into Redstone Dust
		input = [
			{ 'type': 'neoforge:single', 'fluid': 'hephaestus:molten_redstone', 'amount': 90 }
		]
		results = [
			{ 'id': 'minecraft:redstone' },
		]
		m.recipes.create.CompactingRecipe(event, 'kubejs:compacting_redstone_dust', input, results)
		
		// Compacting into Redstone Dust
		input = [
			{ 'type': 'neoforge:single', 'fluid': 'hephaestus:molten_ender', 'amount': 90 }
		]
		results = [
			{ 'id': 'minecraft:ender_pearl' },
		]
		m.recipes.create.CompactingRecipe(event, 'kubejs:compacting_ender_pearl', input, results)
		
	})(event);
	
// Add Casting recipes
	(function(event) {
		// Input:	Resonant Ender
		// Output:	Ender Pearl
		
		// Input:	Energized Glowstone
		// Output:	Glowstone Dust
		
		// Input:	Destablized Redstone
		// Output:	Redstone Dust
	})(event);
	
// Add Alloying recipes
	(function(event) {
		let input;
		let results;
		// Enderium
		input = [
			{
				fluid: 'tconstruct:molten_lead',
				amount: 270
			},
			{
				fluid: 'tconstruct:molten_diamond',
				amount: 90
			},
			{
				fluid: 'tconstruct:molten_ender',
				amount: 180
			}
		]
		results = {
			id: 'tconstruct:molten_enderium',
			amount: 360
		}
		m.recipes.metallurgy.AlloyingRecipe(event, 'kubejs:alloying_enderium', input, results, 1000)
		
		// Lumium
		input = [
			{
				fluid: 'tconstruct:molten_glowstone',
				amount: 360
			},
			{
				fluid: 'tconstruct:molten_silver',
				amount: 90
			},
			{
				fluid: 'tconstruct:molten_tin',
				amount: 270
			}
		]
		results = {
			id: 'tconstruct:molten_lumium',
			amount: 360
		}
		m.recipes.metallurgy.AlloyingRecipe(event, 'kubejs:alloying_lumium', input, results, 1000)
		
		// Signalium
		input = [
			{
				fluid: 'tconstruct:molten_copper',
				amount: 270
			},
			{
				fluid: 'tconstruct:molten_silver',
				amount: 90
			},
			{
				fluid: 'tconstruct:molten_redstone',
				amount: 360
			}
		]
		results = {
			id: 'tconstruct:molten_signalum',
			amount: 360
		}
		m.recipes.metallurgy.AlloyingRecipe(event, 'kubejs:alloying_signalum', input, results, 1000)
		
		// Constantan
		input = [
			{
				fluid: 'tconstruct:molten_copper',
				amount: 90
			},
			{
				fluid: 'tconstruct:molten_nickel',
				amount: 90
			}
		]
		results = {
			id: 'tconstruct:molten_constantan',
			amount: 180
		}
		m.recipes.metallurgy.AlloyingRecipe(event, 'kubejs:alloying_constantan', input, results, 1000)
		
		
	})(event);
	
// Ars Enchanting Recipes
	(function(event) {
		let input;
		let primeInput;
		let results;
		
		// Fluix Seed
		input = [
			{ item: 'ae2:quartz_block' },
			{ item: 'ae2:quartz_block' },
			{ item: 'ae2:quartz_block' },
			{ item: 'ae2:quartz_block' },
			{ item: 'ars_nouveau:source_gem_block' },
			{ item: 'ars_nouveau:source_gem_block' },
			{ item: 'ars_nouveau:source_gem_block' },
			{ item: 'ars_nouveau:source_gem_block' }
		];
		primeInput = [
			{ tag: 'c:seeds' }
		];
		results = {
				id: 'kubejs:fluix_crystal_seed',
				count: 1
		};
		m.recipes.magic.ArsEnchantingRecipe(event, 'kubejs:enchanting_fluix_seed', input, primeInput, results, 10000)
		
		
	})(event);
	
// Ars Imbueing Recipes
	(function(event) {
		let input, results;
		
		// Certus Quartz to Charged Certus Quartz
		input = [
			{ item: 'ae2:certus_quartz_crystal' }
		];
		results = {
				id: 'ae2:charged_certus_quartz_crystal',
				count: 1
		};
		m.recipes.magic.ArsImbueingRecipe(event, 'kubejs:imbueing_charged_certus_quartz', input, results)
		
	})(event);
	
// Botania Mana Infusion Recipes
	(function(event) {
		let input, results;
		
		// Certus Quartz to Charged Certus Quartz
		input = [
			{ item: 'ae2:certus_quartz_crystal' }
		];
		results = {
				id: 'ae2:charged_certus_quartz_crystal',
				count: 1
		};
		m.recipes.magic.BotaniaManaInfusionRecipe(event, 'kubejs:imbueing_charged_certus_quartz', input, results, 300)
		
	})(event);
	
// Sequenced recipes
	(function(event) {
		// Add recipe to grow AE Crystals from Spouting Water on their seed forms
		let growAECrystals = (event, recipeName, input, results, transitionalItem) => {
			event.custom({
				type: 'create:sequenced_assembly',
				//id: recipeName,
				ingredient: { item: input },
				loops: 4,
				results: [
					{ id: results }
				],
				sequence: [
					{
						type: 'create:filling',
						ingredients: [
							{ item: transitionalItem },
							{ type: 'neoforge:single', fluid: 'minecraft:water', 'amount': 250 }
						],
						results: [
							{ id: transitionalItem }
						]
					}
				],
				transitional_item: {
					id: transitionalItem
				}
			});
		}
		// Grow Certus Crystals
		growAECrystals(event, 'kubejs:grow_certus_crystal_1',	'kubejs:certus_crystal_seed',	'kubejs:tiny_certus_crystal', 	'kubejs:growing_certus_seed', )
		growAECrystals(event, 'kubejs:grow_certus_crystal_2',	'kubejs:tiny_certus_crystal',	'kubejs:small_certus_crystal', 	'kubejs:growing_tiny_certus_crystal')
		growAECrystals(event, 'kubejs:grow_certus_crystal_3',	'kubejs:small_certus_crystal',	'ae2:certus_quartz_crystal', 	'kubejs:growing_small_certus_crystal')
		
		// Grow Fluix Crystals
		growAECrystals(event, 'kubejs:grow_fluix_crystal_1',	'kubejs:fluix_crystal_seed',	'kubejs:tiny_fluix_crystal', 	'kubejs:growing_fluix_seed', )
		growAECrystals(event, 'kubejs:grow_fluix_crystal_2',	'kubejs:tiny_fluix_crystal',	'kubejs:small_fluix_crystal', 	'kubejs:growing_tiny_fluix_crystal')
		growAECrystals(event, 'kubejs:grow_fluix_crystal_3',	'kubejs:small_fluix_crystal',	'ae2:fluix_crystal', 			'kubejs:growing_small_fluix_crystal')
		
		// Make Processors using Create
		const processors = [
			{
				input: 'ae2:printed_logic_processor',
				output: 'ae2:logic_processor',
				transitional: 'kubejs:incomplete_logic_processor'
			},
			{
				input: 'ae2:printed_calculation_processor',
				output: 'ae2:calculation_processor',
				transitional: 'kubejs:incomplete_calculation_processor'
			},
			{
				input: 'ae2:printed_engineering_processor',
				output: 'ae2:engineering_processor',
				transitional: 'kubejs:incomplete_engineering_processor'
			}
		];
		processors.forEach(p => {
			event.custom({
				type: 'create:sequenced_assembly',
				ingredient: { item: p.input },
				loops: 1,
				results: [
					{ id: p.output }
				],
				sequence: [
					{
						type: 'create:deploying',
						ingredients: [
							{ item: p.transitional },
							{ tag: 'c:dusts/redstone' }
						],
						results: [
							{ id: p.transitional }
						]
					},
					{
						type: 'create:deploying',
						ingredients: [
							{ item: p.transitional },
							{ item: 'ae2:printed_silicon' }
						],
						results: [
							{ id: p.transitional }
						]
					},
					{
						type: 'create:pressing',
						ingredients: [
							{ item: p.transitional }
						],
						results: [
							{ id: p.transitional }
						]
					}
				],
				transitional_item: {
					id: p.transitional
				}
			});
		});
		
	})();
	
// Deployer recipes
	(function(event) {
		let input;
		let results;
		// Input:		Gold, Certus Quartz Crystal, Diamond, Silicon
		// Deployed:	AE2 Inscriber Plates
		// Output:		Circuit
		
		// Calculation Processor
		input = [
			{ item: 'ae2:certus_quartz_crystal' },   	// Input on belt/depot
			{ item: 'ae2:calculation_processor_press' }	// Item held by Deployer
		]
		results =  [
			{ id: 'ae2:printed_calculation_processor' }
		]
		m.recipes.create.DeployingRecipe(event, 'kubejs:deploying_calculation_processor_circuit', input, results)
		
		// Logic Circuit
		input = [
			{ item: 'alltheores:electrum_ingot' },   // Input on belt/depot
			{ item: 'ae2:logic_processor_press' }		// Item held by Deployer
		]
		results =  [
			{ id: 'ae2:printed_logic_processor' }
		]
		m.recipes.create.DeployingRecipe(event, 'kubejs:deploying_logic_processor_circuit', input, results)
		
		// Engineering Circuit
		input = [
			{ item: 'minecraft:diamond' },   			// Input on belt/depot
			{ item: 'ae2:engineering_processor_press' }	// Item held by Deployer
		]
		results =  [
			{ id: 'ae2:printed_engineering_processor' }
		]
		m.recipes.create.DeployingRecipe(event, 'kubejs:deploying_engineering_processor_circuit', input, results)
		
		input = [
			{ item: 'ae2:silicon' },   	// Input on belt/depot
			{ item: 'ae2:silicon_press' }	// Item held by Deployer
		]
		results =  [
			{ id: 'ae2:printed_silicon' }
		]
		m.recipes.create.DeployingRecipe(event, 'kubejs:deploying_printed_silicon', input, results)
		
	})(event);

// Add Stone Cutter recipes
	(function(event) {
		// AE2 Press Plates
		let plates = ['ae2:calculation_processor_press', 'ae2:engineering_processor_press', 'ae2:logic_processor_press', 'ae2:silicon_press'];
		plates.forEach(plate => {
			//event.remove({ output: plate });
			event.stonecutting(plate, 'alltheores:iron_plate');
		});
		
		
	})(event);
	
// Add Charging recipes
	(function(event) {
		//event.remove({id: 'createaddition:compat/ae2/charged_certus_quartz'}) 
		//createChargingRecipe(event, 'kubejs:charge_certus_quartz_crystal', 'ae2:certus_quartz_crystal', 'ae2:charged_certus_quartz_crystal', 10000, 500)
		m.recipes.create.EnergisingRecipe(event, 'kubejs:energise_certus_quartz_crystal', 'ae2:certus_quartz_crystal', 'ae2:charged_certus_quartz_crystal', 1000)
		
	})(event);

// Add Crafting Table recipes	
	(function(event) {
		// Make the Seeds from the Crystals
		event.shapeless('2x kubejs:certus_crystal_seed', ['ae2:certus_quartz_crystal']);
		event.shapeless('2x kubejs:fluix_crystal_seed', ['ae2:fluix_crystal']);
	})(event);
	
// Disable Useless / Removed / Not Applicable Recipes
	(function(event) {
		let oreNames;
		//event.remove({id: ''});
		
		// Disable Ore Hammers
		let hammers = ['copper_ore_hammer', 'iron_ore_hammer', 'bronze_ore_hammer', 'invar_ore_hammer', 'platinum_ore_hammer'];
		hammers.forEach(hammer => {
			// Disable Ore Hammers
			event.remove({id: 'alltheores:' + hammer});
			// Disable recipes using Ore Hammers
			event.remove({input: 'alltheores:' + hammer});
		});
		
		// Disable ATO's Ore Dust Recipes, to force using create mixing, metallurgy or the Hephaestus Forge to get alloys
		oreNames = ['brass', 'bronze', 'constantan', 'electrum', 'enderium', 'invar', 'lumium', 'signalum', 'steel'];
		oreNames.forEach(oreName => {
			event.remove({id: 'alltheores:crafting/' + oreName + '/alloy_blending_from_dust'});
		});
		
		// Disable World Transformations for Certus & Fluix
		event.remove({id: 'ae2:transform/certus_quartz_crystals'});
		event.remove({id: 'ae2:transform/fluix_crystals'});
		event.remove({id: 'ae2:transform/fluix_crystal'});
		event.remove({id: 'create:mixing/compat/ae2/fluix_crystal'});
		
		oreNames = ['aluminum', 'lead', 'nickel', 'osmium', 'platinum',
		'silver', 'tin', 'uranium', 'zinc', 'iridium', 'steel', 'invar',
		'electrum', 'bronze', 'brass', 'enderium', 'lumium', 'signalum',
		'constantan', 'copper', 'iron', 'gold', 'diamond', 'netherite' ];
		oreNames.forEach(oreName => {
			event.remove({output: 'alltheores:' + oreName + '_gear'});
			event.remove({output: 'alltheores:' + oreName + '_rod'});
		});
		
		// Remove useless gear cast
		event.remove({output: 'hephaestus:gear_cast'});
		event.remove({output: 'hephaestus:graphite_gear_cast'});
		event.remove({output: 'hephaestus:rod_cast'});
		event.remove({output: 'hephaestus:graphite_rod_cast'});
		
		// Remove Bad Recipe
		event.remove({id: 'ore_doubling_mod:filling/electron_tube'});
		
		// Remove extra Molten Fluids from Mint & Machine
		
		if (false) {
			oreNames = ['cast_iron', 'industrial_iron', 'titanium', 'martian_steel', 
			'chorium', 'magnetic_alloy', 'klaxium', 'zirconium', 'deorum', 'obsidian_steel', 
			'koboldite', 'prosperity', 'inferium', 'prudentium', 'tertium', 'imperium', 
			'supremium', 'awakened_supremium', 'soulium', 'malachite', 'saffron', 'crimson', 
			'auraete', 'mazarine', 'ancient_metal', 'black_steel', 'cursium', 'enderite', 
			'ironwood', 'knightmetal', 'steelleaf', 'fiery_metal', 'cloggrum', 'froststeel', 
			'rogdorium', 'forgotten_metal', 'stratus', 'noctite', 'wrought_iron'];
			oreNames.forEach(oreName => {
				event.remove({input: 	'mintmachine_molten:molten_' + oreName });
				event.remove({output: 	'mintmachine_molten:molten_' + oreName });
			});
		}
		
		//event.remove({id: ''});
		
		
		// Get rid of Wolframite since it has no use
		
		
		
	})(event);

	
}
	
//
	// Add Additional Recipes that use the Create: Aquatic Ambition Ingot, and the Create: Deep Dark Ingot
	
	// make mixing recipe to make hephaestus:molten_prismarine
	//		Input: 	copper_nugget
	//				minecraft:prismarine
	//
	//		Output:	hephaestus:molten_prismarine x90
	
	// Compacting Recipe
	//		Input: 	hephaestus:molten_prismarine x90
	// 
	//		Output:	create_aquatic_ambitions:prismarine_alloy
	// 
	
	// Produce Echo Shards?:
	// Mixing:
	//		Input: 	source gem block
	//				create_deep_dark:molten_echo x1000
	//
	//		Output:	echo shard x4
	//				create_deep_dark:molten_echo x900
	// 
	
	// use Botania mana_pool to make charged certus from certus and mana
	
	// use Ars Imbuement Chamber to make certus block from quartz block
	
	// Get rid of entro seed and use Goo to make entro clusters
	
	// New Ideas
		// Mix: 	Destablized Redstone and Liquid Mana
		// Output: 	Energized Glowstone
		
		// Mix: 	Liquid Mana and Iron
		// Output: 	Manasteel
		
		// Mix: 	Liquid Source and Copper
		// Output: 	Arcane Ingot
		
		// Mix: 	#MagicFluid (Liquid Mana or Liquid Source), Resonant Ender and #MagicIngot (Manasteel, or Arcane Ingot)
		// Output: 	Mithril Ingot
		// Remove irons:Mithril from worldgen
		
		// Make irons common ink using create_dragons_plus:black_dye
		
		// Item: 	Copper Ingot
		// Spout: 	Liquid Source
		// Output: 	Arcane Ingot
		
		// Item: 	Iron Ingot
		// Spout: 	Liquid Mana
		// Output: 	Manasteel Ingot
		
		// Item: 	Glowstone Dust
		// Spout: 	Liquid Mana or Liquid Source
		// Output: 	Arcane Essence
		
		// Add an Entro Crystal Growth Craft maybe feeding it liquid source, or something similar
	
	
})

if (true) {
	let nuggetData = {id: 'create:experience_nugget', chance: 0.75};

	let extraDustChance 		= 0.35;
	let extraNuggetChance 		= 0.25;
	let extraByproductChance 	= 0.50;
	let extraOreChance 			= 0.50;

	let main = {};

	// Class modIdList
	let modIdList = (function() {
		let obj = {};
		
		obj.vanilla 	= 'minecraft';
		obj.create 		= 'create';
		obj.allTheOres 	= 'alltheores';
		obj.metallurgy 	= 'createmetallurgy';
		obj.metalwork 	= 'createmetalwork';
		
		//obj.vanilla = 'minecraft';
		
		return obj;
	})();

	// Class oreDataSetup
	main.oreDataSetup = (function() {
		let obj = {};
		
		obj.LookupByproduct = function(oreName) {
			let byproduct = '';
			
			if (oreName == 'iron') {
				byproduct = `${modIdList.vanilla}:redstone`;
			} else if (oreName == 'copper') {
				byproduct = `${modIdList.vanilla}:clay_ball`;
			} else if (oreName == 'gold') {
				byproduct = `${modIdList.vanilla}:quartz`;
			} else if (oreName == 'zinc') {
				byproduct = `${modIdList.vanilla}:gunpowder`;
				
			} else if (oreName == 'aluminum') {
				byproduct = `${modIdList.vanilla}:clay_ball`;
			} else if (oreName == 'lead') {
				byproduct = `${modIdList.vanilla}:gunpowder`;
			} else if (oreName == 'nickel') {
				byproduct = `${modIdList.vanilla}:redstone`;
			} else if (oreName == 'osmium') {
				byproduct = `${modIdList.vanilla}:quartz`;
			} else if (oreName == 'platinum') {
				byproduct = `${modIdList.vanilla}:quartz`;
			} else if (oreName == 'silver') {
				byproduct = `${modIdList.vanilla}:lapis_lazuli`;
			} else if (oreName == 'tin') {
				byproduct = `${modIdList.vanilla}:redstone`;
			} else if (oreName == 'uranium') {
				byproduct = `${modIdList.vanilla}:lapis_lazuli`;
			}
			
			return byproduct;
		}
		
		obj.LookupAmounts = function(oreName) {
			let min = 1;
			let max = 1;
			
			// ['coal', 'redstone', 'emerald', 'lapis', 'diamond', 'quartz' ]
			
			if (oreName == 'coal') {
				min = 2;
				max = 5;
			} else if (oreName == 'redstone') {
				min = 7;
				max = 9;
			} else if (oreName == 'lapis') {
				min = 16;
				max = 38;
			} else if (oreName == 'diamond') {
				min = 3;
				max = 4;
			} else if (oreName == 'emerald') {
				min = 3;
				max = 4;
			} else if (oreName == 'quartz') {
				min = 3;
				max = 5;
			} else if (oreName == 'copper') {
				min = 10;
				max = 20;
			} else if (oreName == 'ruby') {
				min = 3;
				max = 4;
			} else if (oreName == 'peridot') {
				min = 3;
				max = 4;
			} else if (oreName == 'sapphire') {
				min = 3;
				max = 4;
			} else if (oreName == 'cinnabar') {
				min = 3;
				max = 5;
			} else if (oreName == 'fluorite') {
				min = 4;
				max = 6;
			} else if (oreName == 'sulfur') {
				min = 4;
				max = 6;
			} else if (oreName == 'salt') {
				min = 4;
				max = 6;
			} else {
				return {min: 2, max: 3};
			}
			
			return {min: min, max: max};
		}
		
		obj.Vanilla = function() {
			let modId = modIdList.vanilla;
			let oreNames = ['iron', 'gold', 'copper'];
			let oreData;
			
			// Handle Ore Blocks
			oreNames.forEach(oreName => {
				oreData 	= {}
				oreData.id 	= `${modId}:${oreName}_ore`;
				oreData.tag = `c:ores/${oreName}`;
				oreData.amounts = main.oreDataSetup.LookupAmounts(oreName);
				
				// Crushing data
				oreData.crushingData = [
					{
						id: `${modId}:raw_${oreName}`,
						count: oreData.amounts.min 
					},
					{
						id: `${modId}:raw_${oreName}`,
						count: (oreData.amounts.max - oreData.amounts.min),
						chance: extraOreChance
					}
				]
				oreData.crushingData.push(nuggetData);
				
				// Milling data
				oreData.millingData = [
					{
						id: `${modIdList.create}:crushed_raw_${oreName}`,
						count: 2
					},
					{
						id: `${modIdList.create}:crushed_raw_${oreName}`,
						count: 1,
						chance: extraOreChance
					}
				]
				oreData.millingData.push(nuggetData);
				
				// Smelting data
				oreData.smeltingData = { id: `${modId}:${oreName}_ingot` }
				
				// Blasting data
				oreData.blastingData = { id: `${modId}:${oreName}_ingot` }
				
				// Breaking data
				// Not implemented yet
				
				// Add to oreRawList
				main.oreLists.Ores.push(oreData);
			});
			
			// Handle Raw Ores
			oreNames.forEach(oreName => {
				oreData 	= {}
				oreData.id 	= `${modId}:raw_${oreName}`;
				oreData.tag = `c:raw_materials/${oreName}`;
				
				// Crushing data
				oreData.crushingData = [
					{
						id: `${modIdList.create}:crushed_raw_${oreName}`,
						count: 2
					}
				]
				oreData.crushingData.push(nuggetData);
				
				// Milling data
				oreData.millingData = [
					{
						id: `${modIdList.create}:crushed_raw_${oreName}`,
						count: 2
					}
				]
				oreData.millingData.push(nuggetData);
				
				// Smelting data
				oreData.smeltingData = { id: `${modId}:${oreName}_ingot` }
				
				// Blasting data
				oreData.blastingData = { id: `${modId}:${oreName}_ingot` }
				
				// Add to oreRawList
				main.oreLists.Ores.push(oreData);
			});
				
			// Handle Raw Ore Blocks
			oreNames.forEach(oreName => {
				oreData 	= {}
				oreData.id 	= `${modId}:raw_${oreName}_block`;
				oreData.tag = `c:storage_blocks/raw_${oreName}`;
				
				// Crushing data
				oreData.crushingData = [
					{
						id: `${modIdList.create}:crushed_raw_${oreName}`,
						count: 18
					}
				]
				oreData.crushingData.push(nuggetData);
				
				// Milling data
				oreData.millingData = [
					{
						id: `${modIdList.create}:crushed_raw_${oreName}`,
						count: 18
					}
				]
				oreData.millingData.push(nuggetData);
				
				// Smelting data
				oreData.smeltingData = { id: `${modId}:${oreName}_block` }
				
				// Blasting data
				oreData.blastingData = { id: `${modId}:${oreName}_block` }
				
				// Add to oreRawList
				main.oreLists.Ores.push(oreData);
			});
			
			// Handle Crushed Raw Ore
			oreNames.forEach(oreName => {
				oreData = {}
				oreData.id = `${modIdList.create}:crushed_raw_${oreName}`;
				oreData.tag = `c:crushed_raw_materials/${oreName}`;
				oreData.byproduct = main.oreDataSetup.LookupByproduct(oreName);
				
				// Crushing data
				oreData.crushingData = [
					{
						id: `${modIdList.allTheOres}:${oreName}_dust`,
						count: 2
					},
					{
						id: `${modIdList.allTheOres}:${oreName}_dust`,
						chance: extraDustChance,
						count: 1
					}
				]
				oreData.crushingData.push(nuggetData);
				
				// Milling data
				oreData.millingData = [
					{
						id: `${modIdList.metallurgy}:dirty_${oreName}_dust`,
						count: 1
					},
					{
						id: `${modIdList.metallurgy}:dirty_${oreName}_dust`,
						count: 1,
						chance: extraDustChance
					}
				]
				oreData.millingData.push(nuggetData);
				
				// Washing data
				let outputId = `${modIdList.vanilla}:${oreName}_nugget`
				if (oreName == 'copper') {
					outputId = `${modIdList.allTheOres}:${oreName}_nugget`
				}
				oreData.washingData = [
					{
						id: outputId,
						count: 9
					},
					{
						id: outputId,
						count: 3,
						chance: extraNuggetChance
					}
				]
				// Add Byproduct if applicable
				if (oreData.byproduct != '') {
					oreData.washingData.push(
						{
							id: `${oreData.byproduct}`,
							count: 1,
							chance: extraByproductChance
						}
					)
				}
				oreData.washingData.push(nuggetData);
				
				// Smelting data
				oreData.smeltingData = { id: `${modId}:${oreName}_ingot` }
				
				// Blasting data
				oreData.blastingData = { id: `${modId}:${oreName}_ingot` }
				
				// Add to oreRawList
				main.oreLists.Ores.push(oreData);
			});
			
			// Handle Dirty Ore Dust
			oreNames.forEach(oreName => {
				oreData 			= {}
				oreData.id 			= `${modIdList.metallurgy}:dirty_${oreName}_dust`;
				oreData.tag 		= `c:dirty_dusts/${oreName}`;
				oreData.byproduct	= main.oreDataSetup.LookupByproduct(oreName);
				
				// Washing data
				oreData.washingData = [
					{
						id: `${modIdList.allTheOres}:${oreName}_dust`,
						count: 1
					}
				]
				// Add Byproduct if applicable
				if (oreData.byproduct != '') {
					oreData.washingData.push(
						{
							id: `${oreData.byproduct}`,
							count: 1,
							chance: extraByproductChance
						}
					)
				}
				oreData.washingData.push(nuggetData);
				
				// Add to oreRawList
				main.oreLists.Ores.push(oreData);
			});
			
			// Handle Pure Ore Dust
			// This shouldn't be necessary
			
			// Handle Gems & Misc
			// Handle Ore Blocks
			oreNames = ['coal', 'redstone', 'emerald', 'lapis', 'diamond', 'quartz']
			oreNames.forEach(oreName => {
				oreData 		= {}
				oreData.id 		= `${modId}:${oreName}_ore`;
				oreData.tag 	= `c:ores/${oreName}`;
				oreData.amounts = main.oreDataSetup.LookupAmounts(oreName);
				
				// Crushing data
				let outputId = `${modId}:${oreName}`
				if (oreName == 'lapis') {
					outputId = `${modId}:${oreName}_lazuli`
				}
				oreData.crushingData = [
					{
						id: outputId,
						count: oreData.amounts.min 
					},
					{
						id: outputId,
						count: (oreData.amounts.max - oreData.amounts.min),
						chance: extraOreChance
					}
				]
				oreData.crushingData.push(nuggetData);
				
				// Milling data
				oreData.millingData = [
					{
						id: outputId,
						count: 2
					},
					{
						id: outputId,
						count: 1,
						chance: extraOreChance
					}
				]
				oreData.millingData.push(nuggetData);
				
				// Breaking data
				// Not implemented yet
				
				// Add to oreRawList
				main.oreLists.Ores.push(oreData);
			});
		}
		
		obj.AllTheOres = function() {
			let modId = modIdList.allTheOres;
			let oreNames = ['aluminum', 'lead', 'nickel', 'osmium', 'platinum', 'silver', 'tin', 'uranium', 'zinc'];
			let oreData;
			
			// Handle Ore Blocks
			oreNames.forEach(oreName => {
				oreData 	= {}
				oreData.id 	= `${modId}:${oreName}_ore`;
				oreData.tag = `c:ores/${oreName}`;
				oreData.amounts = main.oreDataSetup.LookupAmounts(oreName);
				
				// Crushing data
				oreData.crushingData = [
					{
						id: `${modId}:raw_${oreName}`,
						count: oreData.amounts.min 
					},
					{
						id: `${modId}:raw_${oreName}`,
						count: (oreData.amounts.max - oreData.amounts.min),
						chance: extraOreChance
					}
				]
				oreData.crushingData.push(nuggetData);
				
				// Milling data
				oreData.millingData = [
					{
						id: `${modIdList.create}:crushed_raw_${oreName}`,
						count: 2
					},
					{
						id: `${modIdList.create}:crushed_raw_${oreName}`,
						count: 1,
						chance: extraOreChance
					}
				]
				oreData.millingData.push(nuggetData);
				
				// Smelting data
				oreData.smeltingData = { id: `${modId}:${oreName}_ingot` }
				
				// Blasting data
				oreData.blastingData = { id: `${modId}:${oreName}_ingot` }
				
				// Breaking data
				// Not implemented yet
				
				// Add to oreRawList
				main.oreLists.Ores.push(oreData);
			});
			
			// Handle Raw Ores
			oreNames.forEach(oreName => {
				oreData 	= {}
				oreData.id 	= `${modId}:raw_${oreName}`;
				oreData.tag = `c:raw_materials/${oreName}`;
				
				// Crushing data
				oreData.crushingData = [
					{
						id: `${modIdList.create}:crushed_raw_${oreName}`,
						count: 2
					}
				]
				oreData.crushingData.push(nuggetData);
				
				// Milling data
				oreData.millingData = [
					{
						id: `${modIdList.create}:crushed_raw_${oreName}`,
						count: 2
					}
				]
				oreData.millingData.push(nuggetData);
				
				// Smelting data
				oreData.smeltingData = { id: `${modId}:${oreName}_ingot` }
				
				// Blasting data
				oreData.blastingData = { id: `${modId}:${oreName}_ingot` }
				
				// Add to oreRawList
				main.oreLists.Ores.push(oreData);
			});
				
			// Handle Raw Ore Blocks
			oreNames.forEach(oreName => {
				oreData 	= {}
				oreData.id 	= `${modId}:raw_${oreName}_block`;
				oreData.tag = `c:storage_blocks/raw_${oreName}`;
				
				// Crushing data
				oreData.crushingData = [
					{
						id: `${modIdList.create}:crushed_raw_${oreName}`,
						count: 18
					}
				]
				oreData.crushingData.push(nuggetData);
				
				// Milling data
				oreData.millingData = [
					{
						id: `${modIdList.create}:crushed_raw_${oreName}`,
						count: 18
					}
				]
				oreData.millingData.push(nuggetData);
				
				// Smelting data
				oreData.smeltingData = { id: `${modId}:${oreName}_block` }
				
				// Blasting data
				oreData.blastingData = { id: `${modId}:${oreName}_block` }
				
				// Add to oreRawList
				main.oreLists.Ores.push(oreData);
			});
			
			// Handle Crushed Raw Ore
			oreNames.forEach(oreName => {
				oreData = {}
				oreData.id = `${modIdList.create}:crushed_raw_${oreName}`;
				oreData.tag = `c:crushed_raw_materials/${oreName}`;
				oreData.byproduct = main.oreDataSetup.LookupByproduct(oreName);
				
				// Crushing data
				oreData.crushingData = [
					{
						id: `${modIdList.allTheOres}:${oreName}_dust`,
						count: 2
					},
					{
						id: `${modIdList.allTheOres}:${oreName}_dust`,
						chance: extraDustChance,
						count: 1
					}
				]
				oreData.crushingData.push(nuggetData);
				
				// Milling data
				let outputId = `${modIdList.metalwork}:dirty_${oreName}_dust`
				if (oreName == 'zinc') {
					outputId = `${modIdList.metallurgy}:dirty_${oreName}_dust`
				}
				oreData.millingData = [
					{
						id: outputId,
						count: 1
					},
					{
						id: outputId,
						count: 1,
						chance: extraDustChance
					}
				]
				oreData.millingData.push(nuggetData);
				
				// Washing data
				oreData.washingData = [
					{
						id: `${modIdList.allTheOres}:${oreName}_nugget`,
						count: 9
					},
					{
						id: `${modIdList.allTheOres}:${oreName}_nugget`,
						count: 3,
						chance: extraNuggetChance
					}
				]
				// Add Byproduct if applicable
				if (oreData.byproduct != '') {
					oreData.washingData.push(
						{
							id: `${oreData.byproduct}`,
							count: 1,
							chance: extraByproductChance
						}
					)
				}
				oreData.washingData.push(nuggetData);
				
				// Smelting data
				oreData.smeltingData = { id: `${modId}:${oreName}_ingot` }
				
				// Blasting data
				oreData.blastingData = { id: `${modId}:${oreName}_ingot` }
				
				// Add to oreRawList
				main.oreLists.Ores.push(oreData);
			});
			
			// Handle Dirty Ore Dust
			oreNames.forEach(oreName => {
				oreData 			= {}
				oreData.id 			= `${modIdList.metalwork}:dirty_${oreName}_dust`;
				oreData.tag 		= `c:dirty_dusts/${oreName}`;
				oreData.byproduct	= main.oreDataSetup.LookupByproduct(oreName);
				if (oreName == 'zinc') {
					oreData.id = `${modIdList.metallurgy}:dirty_${oreName}_dust`;
				}
				
				// Washing data
				oreData.washingData = [
					{
						id: `${modIdList.allTheOres}:${oreName}_dust`,
						count: 1
					}
				]
				// Add Byproduct if applicable
				if (oreData.byproduct != '') {
					oreData.washingData.push(
						{
							id: `${oreData.byproduct}`,
							count: 1,
							chance: extraByproductChance
						}
					)
				}
				oreData.washingData.push(nuggetData);
				
				// Add to oreRawList
				main.oreLists.Ores.push(oreData);
			});
			
			// Handle Pure Ore Dust
			// This shouldn't be necessary
			
			// Handle Gems & Misc
			// Handle Ore Blocks
			oreNames = ['ruby', 'peridot', 'sapphire', 'cinnabar', 'fluorite', 'sulfur', 'salt']
			oreNames.forEach(oreName => {
				oreData 		= {}
				oreData.id 		= `${modId}:${oreName}_ore`;
				oreData.tag 	= `c:ores/${oreName}`;
				oreData.amounts = main.oreDataSetup.LookupAmounts(oreName);
				
				// Crushing data
				oreData.crushingData = [
					{
						id: `${modId}:${oreName}`,
						count: oreData.amounts.min 
					},
					{
						id: `${modId}:${oreName}`,
						count: (oreData.amounts.max - oreData.amounts.min),
						chance: extraOreChance
					}
				]
				oreData.crushingData.push(nuggetData);
				
				// Milling data
				oreData.millingData = [
					{
						id: `${modId}:${oreName}`,
						count: 2
					},
					{
						id: `${modId}:${oreName}`,
						count: 1,
						chance: extraOreChance
					}
				]
				oreData.millingData.push(nuggetData);
				
				// Breaking data
				// Not implemented yet
				
				// Add to oreRawList
				main.oreLists.Ores.push(oreData);
			});
			
			// Handle any outlier changes (such as Iridium)
			
			// Iridium
			(function() {
				if (true) {
					let oreName = 'iridium';
					
					// Blocks
					(function() {
						oreData 	= {}
						oreData.id 	= `${modId}:${oreName}_ore`;
						oreData.tag = `c:ores/${oreName}`;
						oreData.amounts = main.oreDataSetup.LookupAmounts(oreName);
						
						// Crushing data
						oreData.crushingData = [
							{
								id: `${modId}:raw_${oreName}`,
								count: oreData.amounts.min 
							},
							{
								id: `${modId}:raw_${oreName}`,
								count: (oreData.amounts.max - oreData.amounts.min),
								chance: extraOreChance
							}
						];
						oreData.crushingData.push(nuggetData);
						
						// Milling data
						oreData.millingData = [
							{
								id: `${modIdList.metalwork}:crushed_raw_${oreName}`,
								count: 2
							},
							{
								id: `${modIdList.metalwork}:crushed_raw_${oreName}`,
								count: 1,
								chance: extraOreChance
							}
						];
						oreData.millingData.push(nuggetData);
						
						// Smelting data
						oreData.smeltingData = { id: `${modId}:${oreName}_ingot` };
						
						// Blasting data
						oreData.blastingData = { id: `${modId}:${oreName}_ingot` };
						
						// Breaking data
						// Not implemented yet
						
						// Add to oreRawList
						main.oreLists.Ores.push(oreData);
					})();
					
					// Raw
					(function() {
						oreData 	= {}
						oreData.id 	= `${modId}:raw_${oreName}`;
						oreData.tag = `c:raw_materials/${oreName}`;
						
						// Crushing data
						oreData.crushingData = [
							{
								id: `${modIdList.metalwork}:crushed_raw_${oreName}`,
								count: 2
							}
						]
						oreData.crushingData.push(nuggetData);
						
						// Milling data
						oreData.millingData = [
							{
								id: `${modIdList.metalwork}:crushed_raw_${oreName}`,
								count: 2
							}
						]
						oreData.millingData.push(nuggetData);
						
						// Smelting data
						oreData.smeltingData = { id: `${modId}:${oreName}_ingot` }
						
						// Blasting data
						oreData.blastingData = { id: `${modId}:${oreName}_ingot` }
						
						// Add to oreRawList
						main.oreLists.Ores.push(oreData);
					})();
					
					// Raw Block
					(function() {
						oreData 	= {};
						oreData.id 	= `${modId}:raw_${oreName}_block`;
						oreData.tag = `c:storage_blocks/raw_${oreName}`;
						
						// Crushing data
						oreData.crushingData = [
							{
								id: `${modIdList.metalwork}:crushed_raw_${oreName}`,
								count: 18
							}
						];
						oreData.crushingData.push(nuggetData);
						
						// Milling data
						oreData.millingData = [
							{
								id: `${modIdList.metalwork}:crushed_raw_${oreName}`,
								count: 18
							}
						];
						oreData.millingData.push(nuggetData);
						
						// Smelting data
						oreData.smeltingData = { id: `${modId}:${oreName}_block` }
						
						// Blasting data
						oreData.blastingData = { id: `${modId}:${oreName}_block` }
						
						// Add to oreRawList
						main.oreLists.Ores.push(oreData);
					})();
					
					// Crushed Raw Ore
					(function() {
						oreData = {}
						oreData.id = `${modIdList.metalwork}:crushed_raw_${oreName}`;
						oreData.tag = `c:crushed_raw_materials/${oreName}`;
						oreData.byproduct = main.oreDataSetup.LookupByproduct(oreName);
						
						// Crushing data
						oreData.crushingData = [
							{
								id: `${modIdList.allTheOres}:${oreName}_dust`,
								count: 2
							},
							{
								id: `${modIdList.allTheOres}:${oreName}_dust`,
								chance: extraDustChance,
								count: 1
							}
						];
						oreData.crushingData.push(nuggetData);
						
						// Milling data
						oreData.millingData = [
							{
								id: `${modIdList.allTheOres}:${oreName}_dust`,
								count: 1
							},
							{
								id: `${modIdList.allTheOres}:${oreName}_dust`,
								count: 1,
								chance: extraDustChance
							}
						];
						oreData.millingData.push(nuggetData);
						
						// Washing data
						oreData.washingData = [
							{
								id: `${modIdList.allTheOres}:${oreName}_nugget`,
								count: 9
							},
							{
								id: `${modIdList.allTheOres}:${oreName}_nugget`,
								count: 3,
								chance: extraNuggetChance
							}
						];
						// Add Byproduct if applicable
						if (oreData.byproduct != '') {
							oreData.washingData.push(
								{
									id: `${oreData.byproduct}`,
									count: 1,
									chance: extraByproductChance
								}
							)
						};
						oreData.washingData.push(nuggetData);
						
						// Smelting data
						oreData.smeltingData = { id: `${modId}:${oreName}_ingot` }
						
						// Blasting data
						oreData.blastingData = { id: `${modId}:${oreName}_ingot` }
						
						// Add to oreRawList
						main.oreLists.Ores.push(oreData);
					})();
				}
			})();
			
		}
		
		return obj;
	})();

	// Class oreLists
	main.oreLists = (function() {
		let obj = {};
		
		obj.Ores;
		
		obj.Init = function() {
			obj.Ores = [];
		}
		
		obj.AddOres = function() {
			// Vanilla
			if (true) {
				// Handle Vanilla Ore Blocks
				main.oreDataSetup.Vanilla();	
				
				// Handle ATO Ore Blocks
				main.oreDataSetup.AllTheOres();	
			}
			
		}
		
		
		
		return obj;
		
	})();

	// Class recipe
	main.recipe = (function() {
		let obj = {};
		
		obj.AddMilling = function(event, oreData, processingTime) {
			if (processingTime == undefined) { processingTime = 50; }
			
			let recipeData = {}
			recipeData.type = 'create:milling';
			if (oreData.tag !== undefined) {
				recipeData.ingredients = [{tag: oreData.tag}];
			} else {
				recipeData.ingredients = [{item: oreData.id}];
			}
			recipeData.processing_time = processingTime;
			recipeData.results = oreData.millingData;
			
			event.custom(recipeData)
		}
		
		obj.AddCrushing = function(event, oreData, processingTime) { 
			if (processingTime == undefined) { processingTime = 250; }
			
			let recipeData = {}
			recipeData.type = 'create:crushing';
			if (oreData.tag !== undefined) {
				recipeData.ingredients = [{tag: oreData.tag}];
				
			} else {
				recipeData.ingredients = [{item: oreData.id}];
			}
			recipeData.processing_time = processingTime;
			recipeData.results = oreData.crushingData;
			
			event.custom(recipeData)
		}
		
		obj.AddWashing = function(event, oreData) {
			let recipeData = {}
			recipeData.type = 'create:splashing';
			if (oreData.tag !== undefined) {
				recipeData.ingredients = [{tag: oreData.tag}];
			} else {
				recipeData.ingredients = [{item: oreData.id}];
			}
			recipeData.results = oreData.washingData;
			
			event.custom(recipeData)
		}
		
		obj.AddSmelting = function(event, oreData, cookingTime) {
			if (cookingTime == undefined) { cookingTime = 200; }
			
			let recipeData = {}
			recipeData.type = 'minecraft:smelting';
			recipeData.category = 'misc';
			if (oreData.tag !== undefined) {
				recipeData.ingredient = {tag: oreData.tag};
			} else {
				recipeData.ingredient = {item: oreData.id};
			}
			recipeData.cookingtime = cookingTime
			recipeData.experience = 1.0;
			recipeData.result = oreData.smeltingData;
			
			event.custom(recipeData)
		}
		
		obj.AddBlasting = function(event, oreData, cookingTime) {
			if (cookingTime == undefined) { cookingTime = 100; }
			
			let recipeData = {}
			recipeData.type = 'minecraft:blasting';
			recipeData.category = 'misc';
			if (oreData.tag !== undefined) {
				recipeData.ingredient = {tag: oreData.tag};
			} else {
				recipeData.ingredient = {item: oreData.id};
			}
			recipeData.cookingtime = cookingTime
			recipeData.experience = 1.0;
			recipeData.result = oreData.smeltingData;
			
			event.custom(recipeData)
		}
		
		return obj;
	})();

	// Class setup
	main.setup = (function() {
		let obj = {};
		
		obj.OreLists = function() {
			main.oreLists.Init();
			
			main.oreLists.AddOres();
		}
		
		obj.ClearOldRecipes = function(event) {
			main.oreLists.Ores.forEach(oreData => {
				// Remove Crushing Recipes
				event.remove({input: oreData.id, type: 'create:crushing'});
				if (oreData.tag !== undefined) {
					event.remove({input: oreData.tag, type: 'create:crushing'});
				}
				
				// Remove Milling Recipes
				event.remove({input: oreData.id, type: 'create:milling'});
				if (oreData.tag !== undefined) {
					event.remove({input: oreData.tag, type: 'create:milling'});
				}
				
				// Remove Washing Recipes
				event.remove({input: oreData.id, type: 'create:splashing'});
				if (oreData.tag !== undefined) {
					event.remove({input: oreData.tag, type: 'create:splashing'});
				}
				
				// Remove Smelting Recipes
				event.remove({input: oreData.id, type: 'minecraft:smelting'});
				if (oreData.tag !== undefined) {
					event.remove({input: oreData.tag, type: 'create:smelting'});
				}
				
				// Remove Blasting Recipes
				event.remove({input: oreData.id, type: 'minecraft:blasting'});
				if (oreData.tag !== undefined) {
					event.remove({input: oreData.tag, type: 'create:blasting'});
				}
				
			});
		}
		
		obj.Recipes = function(event) {
			// Clear Old Recipes
			obj.ClearOldRecipes(event);
			
			let oreList = main.oreLists.Ores;
			
			oreList.forEach(oreData => {
				// Crushing Recipes
				if (oreData.crushingData && oreData.crushingData.length > 0) {
					main.recipe.AddCrushing(event, oreData);
				}
				
				// Milling Recipes
				if (oreData.millingData && oreData.millingData.length > 0) {
					main.recipe.AddMilling(event, oreData);
				}
				
				// Washing Recipes
				if (oreData.washingData && oreData.washingData.length > 0) {
					main.recipe.AddWashing(event, oreData);
				}
				
				// Smelting Recipes
				if (oreData.smeltingData) {
					main.recipe.AddSmelting(event, oreData);
				}
				
				// Blasting Recipes
				if (oreData.blastingData) {
					main.recipe.AddBlasting(event, oreData);
				}
			});
			
			// Add Ore Block Breaking Changes Here
			//---
		}
		
		return obj;
		
	})();

	// Method Init
	main.Init = function(event) {
		// Setup Ore Lists
		main.setup.OreLists();
		
		// Setup Recipes
		main.setup.Recipes(event);
		
	}


	// Call Initialization Function
	ServerEvents.recipes(event => {
		if (true) {
			main.Init(event);
		}
	});

}
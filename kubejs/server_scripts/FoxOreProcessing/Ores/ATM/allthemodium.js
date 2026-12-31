//----------------------------------------------------------------------------------------------------
// * Processing
//----------------------------------------------------------------------------------------------------
// Namespaces
let Fox 					= Fox || {};
Fox.Processing 				= Fox.Processing || {};
Fox.Processing.Ores 		= Fox.Processing.Ores || {};
Fox.Processing.OresSetup 	= Fox.Processing.OresSetup || {}

// Call Setup Functions
ServerEvents.recipes(event => {
	// Check if running mods with this ore
	let enablingMods = ['allthemodium'];
	if (!Fox.Processing.ShouldLoadModule(enablingMods)) {
		return;
	}
	let namespace = Fox.Processing;

	let oreName 		= 'allthemodium';
	let isMetal			= true;
	let breakAmount 	= 3;

	let data 					= {};
	data.ore					= '#c:ores/' + oreName;
	data.raw					= '#c:raw_materials/' + oreName;
	data.rawBlock				= '#c:storage_blocks/raw_' + oreName;
	//data.ingot 					= '#c:ingots/' + oreName;
	data.ingot 					= 'allthemodium:' + oreName + '_ingot';
	data.crushed				= 'allthemodium:' + oreName + '_clump';
	data.nugget					= '#c:nuggets/' + oreName;
	data.byproduct 				= '';
	data.meltingFluid			= 'forge:molten_' + oreName;
	data.moltenFluid			= 'allthemodium:molten_' + oreName;
	data.moltenFluidToRemove 	= [];
	data.moltenByproduct		= [];
	data.moltenMolds 			= [];
	data.moltenBucket 			= 'tconstruct:molten_' + oreName + '_bucket';
	
	//------------------------------------------------
	// Setup
	//------------------------------------------------
	let setup = function(event) {
		removeRecipes(event);
		addRecipes(event);
	}
	
	//------------------------------------------------
	// Remove Recipes
	//------------------------------------------------
	let removeRecipes = function(event) {
		// If item is Metal, and Using ReducedSmelting
		if (isMetal && Fox.Processing.UsingReducedSmelting) {
			// Remove Smelting
			namespace.Smelting.RemoveRecipeByInput(event, data.raw);
			// Remove Blasting
			namespace.Blasting.RemoveRecipeByInput(event, data.raw);
		}
		// Millstone
		namespace.Millstone.RemoveRecipeByInput(event, data.raw);
		
		// Remove Crushing - Ore
		namespace.Crushing.RemoveRecipeByInput(event, data.ore);
		// Remove Crushing - Raw
		namespace.Crushing.RemoveRecipeByInput(event, data.raw);
		// Remove Crushing - Raw Block
		namespace.Crushing.RemoveRecipeByInput(event, data.rawBlock);

		// Remove Washing
		namespace.Washing.RemoveRecipeByInput(event, data.crushed);
		
		// Handle Melting/Molten Recipes
		if (Fox.Processing.UsingMolten) {
			// Remove Melting
			//namespace.Melting.RemoveOreMeltingRecipeByInput(event, data.raw);
			namespace.Melting.RemoveOreMeltingRecipeByInput(event, data.crushed);
			//namespace.Melting.RemoveOreMeltingRecipeByInput(event, data.ore);

			// Remove Molten - Main
			namespace.Molten.RemoveRecipes(event, data.moltenFluid, data.moltenMolds, data.moltenBucket);
			// Remove Molten - Extra Fluids
			data.moltenFluidToRemove.forEach(fluid => {
				namespace.Molten.RemoveFluidMixingRecipes(event, fluid);	
			});
		}
		
	}

	//------------------------------------------------
	// Add Recipes
	//------------------------------------------------
	let addRecipes = function(event) {
		// If item is Metal, and Using ReducedSmelting
		if (isMetal && Fox.Processing.UsingReducedSmelting) {
			// Add Smelting
			namespace.Smelting.AddRecipe(event, data.raw, data.nugget, Fox.Processing.SmeltingAmount);
			// Add Blasting
			namespace.Blasting.AddRecipe(event, data.raw, data.nugget, Fox.Processing.BlastingAmount);
		}
		// Add Smelting
		namespace.Smelting.AddRecipe(event, data.crushed, data.ingot, 1);
		// Add Blasting
		namespace.Blasting.AddRecipe(event, data.crushed, data.ingot, 1);
		
		// Millstone
		namespace.Millstone.AddRecipe(event, data.raw, data.crushed, Fox.Processing.MillingAmount);
		
		// Add Crushing - Ore
		namespace.Crushing.AddRecipe(event, data.ore, data.crushed, namespace.CrushingAmount * breakAmount, data.byproduct, breakAmount, namespace.CrushingGivesNuggets, breakAmount);
		// Add Crushing - Raw
		namespace.Crushing.AddRecipe(event, data.raw, data.crushed, namespace.CrushingAmount, data.byproduct, 1, namespace.CrushingGivesNuggets, 1);
		// Add Crushing - Raw Block
		namespace.Crushing.AddRecipe(event, data.rawBlock, data.crushed, namespace.CrushingAmount * 9, data.byproduct, 9, namespace.CrushingGivesNuggets, 9);

		// Add Washing
		namespace.Washing.AddRecipeForCrushedOre(event, data.crushed, data.nugget, namespace.WashingAmount, data.byproduct, 1, namespace.WashingGivesNuggets, 1)
		
		// Handle Melting/Molten Recipes
		if (Fox.Processing.UsingMolten) {
			// Add Melting
			namespace.Melting.AddCrushedOreRecipe(event, data.crushed, data.meltingFluid, namespace.MeltingCrushedToFluidAmount, data.moltenByproduct, Fox.Processing.MeltingRawToByproductAmount, namespace.MeltingTempSoulLava);

			// Add Molten
			namespace.Molten.AddRecipes(event, data.moltenFluid, data.moltenMolds, data.moltenBucket, data.ingot);
			// Add Molten Mixing Recipes - Raw
			namespace.Molten.AddMixingRecipe(event, [data.raw], data.moltenFluid, 90);
			// Add Molten Mixing Recipes - Crushed
			namespace.Molten.AddMixingRecipe(event, [data.crushed], data.moltenFluid, 180);
		}
	}
	
	
	// Add Setup to OresSetup List
	if (oreName != '') {
		setup(event);
	}
});
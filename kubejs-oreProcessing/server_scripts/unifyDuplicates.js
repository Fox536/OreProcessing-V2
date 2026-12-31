let main = {};
let isClientFile = false;

main.duplicateList = (function() {
	let obj = {};
	
	obj.List = [];
	
	obj.ReplaceList = [];
	
	return obj;
})();

main.removeDuplicates = (function() {
	let obj = {};
	
	obj.RemoveMintMoltenDuplicates = function(event) {
		let duplicates = [
			
		]
		
		// Add ids to List
		duplicates.forEach(duplicate => {
			main.duplicateList.List.push(duplicate);
		});
	}
	
	obj.RemoveMetalworkMoltenDuplicates = function(event) {
		let duplicates = [
			
		]
		
		// Add ids to List
		duplicates.forEach(duplicate => {
			main.duplicateList.List.push(duplicate);
		});
	}
	
	return obj;
})();

if (isClientFile) {
	// listen for client events
	RecipeViewerEvents.removeEntries('item', event => {
		// Remove from JEI
		main.duplicateList.List.forEach(duplicate => {
			//event.remove('neoorigins:orb_of_origin')
		});
	});
	
} else {
	// listen for server events
	RecipeViewerEvents.removeEntries('item', event => {
		// Remove Recipes
		main.duplicateList.List.forEach(duplicate => {
			event.remove({input: duplicate})
			event.remove({output: duplicate})
		});
	});
}
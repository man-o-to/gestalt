(function (factory) {
    typeof define === 'function' && define.amd ? define(factory) :
    factory();
})((function () { 'use strict';

    /**
     * @fileoverview Require specific props when using an icon with Button
     *
     * Gestalt is more permissive than PDS recommends in adding icons to Buttons.
     * Buttons using iconEnd must use:
     * - icon "arrow-down"
     */
    const errorMessage$4 = 'Buttons with="link" using iconEnd must use the "visit" icon';
    const errorMessage2 = 'Buttons using iconEnd must use "arrow-down" icon';
    const rule$g = {
        meta: {
            type: 'suggestion',
            docs: {
                description: 'Button icon restrictions',
                category: 'Gestalt restrictions',
                recommended: false,
                url: 'https://gestalt.pinterest.systems/eslint%20plugin#gestaltbutton-icon-restrictions',
            },
            schema: [
                {
                    type: 'object',
                    additionalProperties: false,
                },
            ],
        },
        create(context) {
            let importedComponent = false;
            // @ts-expect-error - TS7034 - Variable 'localIdentifierName' implicitly has type 'any' in some locations where its type cannot be determined.
            let localIdentifierName;
            const componentName = 'Button';
            // @ts-expect-error - TS7006 - Parameter 'node' implicitly has an 'any' type.
            function getAttribute(node, attributeName) {
                return Object.entries(node.attributes).find(([_key, value]) => value && value.name && value.name.name === attributeName);
            }
            function getValue(attribute) {
                // @ts-expect-error - TS2571 - Object is of type 'unknown'.
                return attribute ? attribute[1].value.value : null;
            }
            return {
                // @ts-expect-error - TS7006 - Parameter 'decl' implicitly has an 'any' type.
                ImportDeclaration(decl) {
                    if (decl.source.value !== 'gestalt') {
                        return;
                    }
                    // @ts-expect-error - TS7006 - Parameter 'node' implicitly has an 'any' type.
                    importedComponent = decl.specifiers.some((node) => {
                        const isValidComponent = node.imported.name === componentName;
                        if (isValidComponent) {
                            localIdentifierName = node.local.name;
                        }
                        return isValidComponent;
                    });
                },
                // @ts-expect-error - TS7006 - Parameter 'node' implicitly has an 'any' type.
                JSXOpeningElement(node) {
                    // @ts-expect-error - TS7005 - Variable 'localIdentifierName' implicitly has an 'any' type.
                    if (!importedComponent || localIdentifierName !== node.name.name) {
                        return;
                    }
                    const iconAttribute = getAttribute(node, 'iconEnd');
                    const iconEndValue = getValue(iconAttribute);
                    const roleAttribute = getAttribute(node, 'role');
                    const roleValue = getValue(roleAttribute);
                    // Not using iconEnd, early return
                    if (!iconAttribute) {
                        return;
                    }
                    // Not using correct props
                    if (roleValue === 'link' && iconEndValue !== 'visit') {
                        context.report(node, errorMessage$4);
                    }
                    else if (roleValue !== 'link' && iconEndValue !== 'arrow-down') {
                        context.report(node, errorMessage2);
                    }
                },
            };
        },
    };

    /** This function returns the properties from a variable in scope
    Example 1:
    const a = { color: "red"}
    <Box color={a}> >> returns the color property
     */
    const getPropertiesFromVariable = ({ variableNode }) => { var _a, _b, _c, _d, _e; return (_e = (_d = (_c = (_b = (_a = variableNode === null || variableNode === void 0 ? void 0 : variableNode.resolved) === null || _a === void 0 ? void 0 : _a.defs) === null || _b === void 0 ? void 0 : _b[0]) === null || _c === void 0 ? void 0 : _c.node) === null || _d === void 0 ? void 0 : _d.init) === null || _e === void 0 ? void 0 : _e.properties; };
    /** This function returns the inline style defined in Box within dangerouslySetInlineStyle
    Example 1: Return the property color from variable a
    <Box dangerouslySetInlineStyle={{ __style: { color: red }}}> >> returns the color property
     */
    const getInlineDefinedStyles$1 = ({ attributeNode }) => {
        var _a, _b, _c, _d;
        const propertyNode = (_c = (_b = (_a = attributeNode === null || attributeNode === void 0 ? void 0 : attributeNode.value) === null || _a === void 0 ? void 0 : _a.expression) === null || _b === void 0 ? void 0 : _b.properties) === null || _c === void 0 ? void 0 : _c[0];
        return ((_d = propertyNode === null || propertyNode === void 0 ? void 0 : propertyNode.key) === null || _d === void 0 ? void 0 : _d.name) === '__style' ? propertyNode === null || propertyNode === void 0 ? void 0 : propertyNode.value.properties : null;
    };
    /** This function returns the opening element independently of the node passed

        Sometimes we have the parent JSXElement node, sometimes the child JSXOpeningElement node
     */
    const getOpeningElement = ({ elementNode }) => elementNode.type === 'JSXOpeningElement' ? elementNode : elementNode === null || elementNode === void 0 ? void 0 : elementNode.openingElement;
    /** This function returns the closing element independently of the node passed

        Sometimes we have the parent JSXElement node, sometimes the child JSXOpeningElement node
     */
    const getClosingElement = ({ elementNode }) => {
        var _a;
        return elementNode.type === 'JSXElement'
            ? elementNode.closingElement
            : (_a = elementNode === null || elementNode === void 0 ? void 0 : elementNode.parent) === null || _a === void 0 ? void 0 : _a.closingElement;
    };
    /** This function returns the style defined a varianle and passed to Box's dangerouslySetInlineStyle
    Example 1: Return the property color from variable a
    const a = { color: "red"}
    <Box dangerouslySetInlineStyle={{ __style: a }}> >> returns the color property
     */
    const getVariableDefinedStyles$1 = ({ variableNode }) => {
        var _a, _b, _c;
        const propertyNode = (_a = getPropertiesFromVariable({ variableNode })) === null || _a === void 0 ? void 0 : _a[0];
        return ((_b = propertyNode === null || propertyNode === void 0 ? void 0 : propertyNode.key) === null || _b === void 0 ? void 0 : _b.name) === '__style' ? (_c = propertyNode === null || propertyNode === void 0 ? void 0 : propertyNode.value) === null || _c === void 0 ? void 0 : _c.properties : null;
    };
    /** This function returns the attribute node within a component node (elementNode) if names (propName) match.
     */
    const getNodeFromPropName = ({ elementNode, propName }) => { var _a, _b; 
    // @ts-expect-error - TS7006 - Parameter 'prop' implicitly has an 'any' type.
    return (_b = (_a = getOpeningElement({ elementNode })) === null || _a === void 0 ? void 0 : _a.attributes) === null || _b === void 0 ? void 0 : _b.find((prop) => { var _a; return ((_a = prop === null || prop === void 0 ? void 0 : prop.name) === null || _a === void 0 ? void 0 : _a.name) === propName; }); };
    /** This function returns the text from a node as it's shown in the code source.
     */
    const getTextNodeFromSourceCode = ({ context, elementNode }) => context.getSourceCode().getText(elementNode);
    /** This function returns an array of objects containing the data for each key/value in the variable object.
    Example 1:
    const a = { color: "red"} >> returns [{ key: "color", value: "red", isValueTypeLiteral: true }]
    Example 2:
    const a = { width: 20} >> returns [{ key: "width", value: 20, isValueTypeLiteral: true }]
    Example 3:
    const a = { onClick: () => {}} >> returns [{ key: "onClick", value: "() => {}", isValueTypeLiteral: false }]
    */
    const retrieveKeyValuesFromVariable = ({ context, variableNode, }) => {
        const properties = getPropertiesFromVariable({ variableNode });
        return properties
            ? // @ts-expect-error - TS7006 - Parameter 'prop' implicitly has an 'any' type.
                properties.map((prop) => {
                    const isLiteral = prop.value.type === 'Literal';
                    return {
                        key: prop.key.name,
                        value: isLiteral ? prop.value.value : context.getSourceCode().getText(prop.value),
                        isValueTypeLiteral: isLiteral,
                    };
                })
            : null;
    };
    /** This function returns a string of literal value formatted as a prop value.
    Example 1:
    { key: "color", value: "red", isValueTypeLiteral: true } >> "red"
    Example 2:
    { key: "width", value: 20, isValueTypeLiteral: true } >> "{20}"
    */
    const buildLiteralValueString = ({ value }) => typeof value === 'number' ? `{${value}}` : `"${value}"`;
    /** This function returns a string of component props
    Example:
    If the node is \<div width={20} \> and newPropsString="color='red'"", it returns "color='red' width={20}"
    */
    const buildProps = ({ context, elementNode, propsToAdd, propSorting = true, propsToRemove, }) => {
        const openingElement = getOpeningElement({ elementNode });
        if (openingElement.attributes.length === 0) {
            return propsToAdd !== null && propsToAdd !== void 0 ? propsToAdd : '';
        }
        const filteredProps = propsToRemove
            ? // @ts-expect-error - TS7006 - Parameter 'prop' implicitly has an 'any' type.
                openingElement.attributes.filter((prop) => !(propsToRemove !== null && propsToRemove !== void 0 ? propsToRemove : []).includes(prop.name.name))
            : openingElement.attributes;
        // @ts-expect-error - TS7006 - Parameter 'prop' implicitly has an 'any' type.
        const previousProps = filteredProps.map((prop) => prop.value
            ? `${prop.name.name}=${getTextNodeFromSourceCode({
            context,
            elementNode: prop.value,
        })}`
            : // catch boolean props
                getTextNodeFromSourceCode({
                    context,
                    elementNode: prop,
                }));
        const propsArray = propsToAdd ? [...previousProps, propsToAdd] : previousProps;
        return propSorting ? propsArray.sort().join(' ') : propsArray.join(' ');
    };
    /** This function returns key/values formatted as component props.
    Example 1:
    { key: "color", value: "red", isValueTypeLiteral: true } >> color="red"
    Example 2:
    { key: "width", value: 20, isValueTypeLiteral: true } >> width={20}
    Example 3:
    { key: "onClick", value: "() => {}", isValueTypeLiteral: false } >> onClick={() => {}}
    */
    const buildPropsFromKeyValues = ({ keyValues }) => {
        if (!keyValues[0])
            return '';
        const newKeyValues = [...keyValues];
        const stringProps = newKeyValues
            .sort((a, b) => {
            if (a.key < b.key)
                return -1;
            if (a.key > b.key)
                return 1;
            return 0;
        })
            .map((pair) => `${pair.key}=${pair.isValueTypeLiteral
        ? buildLiteralValueString({ value: pair.value })
        : `{${pair.value}}`}`)
            .join(' ');
        return stringProps;
    };
    /** This function returns key/values formatted as component props.
    Example:
    [{ key: "color", value: "red", isValueTypeLiteral: true }, { key: "width", value: 20, isValueTypeLiteral: true }] >> 'color="red" width={20}'
    */
    const buildPropsFromKeyValuesVariable = ({ context, variableNode, }) => {
        const keyValues = retrieveKeyValuesFromVariable({
            context,
            variableNode,
        });
        return keyValues ? buildPropsFromKeyValues({ keyValues }) : '';
    };
    /** This function returns the component's name containing the attribute's node (nodeAttribute).
    Example:
    \<div {...props} \/\> returns div for the spread props attribute
    */
    const getVariableNodeInScopeFromName = ({ context, nodeElement, name, }) => {
        const scope = context.getScope(nodeElement);
        // Look in local scope for variable reference
        // @ts-expect-error - TS7006 - Parameter 'reference' implicitly has an 'any' type.
        const variableNode = scope.references.find((reference) => reference.identifier.name === name);
        return variableNode;
    };
    /** This function returns the component's name containing the attribute's node (nodeAttribute).
    Example:
    \<div {...props} \/\> returns div for the spread props attribute
    */
    const getComponentNameFromAttribute = ({ nodeAttribute }) => { var _a, _b; return (_b = (_a = nodeAttribute === null || nodeAttribute === void 0 ? void 0 : nodeAttribute.parent) === null || _a === void 0 ? void 0 : _a.name) === null || _b === void 0 ? void 0 : _b.name; };
    /** This function checks if a given node (importNode) contains a given import path (path), and returns true if so.
    Example 1:
    import { Box } from '@swipebox/morphe'; path="gestalt"
    Example 2:
    import { Box } from 'app/box'; path="app/box"
    */
    const hasImport = ({ importNode, path }) => {
        const importName = importNode.source ? importNode.source.value : null;
        return importName === path;
    };
    /** This function returns an array of arrays containing the named imports ([imported name, local or aliased name]) from a node (importNode).
     */
    const getNamedImportsComponents = ({ importNode }) => {
        var _a;
        // @ts-expect-error - TS7006 - Parameter 'node' implicitly has an 'any' type.
        const namedImports = (_a = importNode === null || importNode === void 0 ? void 0 : importNode.specifiers) === null || _a === void 0 ? void 0 : _a.map((node) => {
            var _a;
            return [
                node.imported.name,
                (_a = node === null || node === void 0 ? void 0 : node.local) === null || _a === void 0 ? void 0 : _a.name,
            ];
        });
        return namedImports;
    };
    /** This function returns the tag of a given node (elementNode).
    Examples:
    \<div \/\> returns "div"
    \<button \/\> returns "button"
    */
    const getHtmlTag = ({ elementNode }) => { var _a, _b; return (_b = (_a = elementNode === null || elementNode === void 0 ? void 0 : elementNode.openingElement) === null || _a === void 0 ? void 0 : _a.name) === null || _b === void 0 ? void 0 : _b.name; };
    /** This function checks if a given node (elementNode) contains a given tag (tagName), and returns true if so.
    Example 1:
    \<div \/\> >> tagName="div" returns true
    Example 2:
    \<div \/\> >> tagName="button" returns false
    */
    const isTag = ({ elementNode, tagName }) => {
        var _a, _b;
        return Array.isArray(tagName)
            ? tagName.includes((_a = elementNode === null || elementNode === void 0 ? void 0 : elementNode.name) === null || _a === void 0 ? void 0 : _a.name)
            : ((_b = elementNode === null || elementNode === void 0 ? void 0 : elementNode.name) === null || _b === void 0 ? void 0 : _b.name) === tagName;
    };
    /** This function checks if a given node (elementNode) contains spread attributes
    Example 1:
    \<div {...props} \/\> >> returns true
    */
    const hasSpreadAttributes = ({ elementNode }) => 
    // @ts-expect-error - TS7006 - Parameter 'attributeNode' implicitly has an 'any' type.
    elementNode.attributes.some((attributeNode) => attributeNode.type === 'JSXSpreadAttribute');
    /** This function checks if a given tag (tagName) in a node (elementNode) contains only a single attribute (attribute), and returns true if so.
    Example 1:
    \<div ref={} \/\> if attribute="ref" returns true
    Example 2:
    \<div ref={} style={} \/\> if attribute="ref" returns false
    */
    const hasLonelyAttribute = ({ elementNode, tagName, attribute }) => {
        var _a, _b, _c;
        return isTag({ elementNode, tagName }) &&
            ((_a = elementNode === null || elementNode === void 0 ? void 0 : elementNode.attributes) === null || _a === void 0 ? void 0 : _a.length) === 1 &&
            ((_c = (_b = elementNode.attributes[0]) === null || _b === void 0 ? void 0 : _b.name) === null || _c === void 0 ? void 0 : _c.name) === attribute;
    };
    /** This function checks if a given tag (tagName) in a node (elementNode) contains a given attribute (attribute), and returns true if so.
    Example 1:
    \<div role="button" \/\> if attribute="role" returns true
    */
    const hasAttributes = ({ elementNode, tagName, attributes }) => isTag({ elementNode, tagName }) &&
        (
        // @ts-expect-error - TS7006 - Parameter 'nodeAttribute' implicitly has an 'any' type.
        elementNode === null || elementNode === void 0 ? void 0 : elementNode.attributes.some((nodeAttribute) => { var _a; return attributes.includes((_a = nodeAttribute === null || nodeAttribute === void 0 ? void 0 : nodeAttribute.name) === null || _a === void 0 ? void 0 : _a.name); }));
    /** This function checks if a given tag (tagName) in a node (elementNode) contains an ARIA attribute, and returns true if so. Pass ignoreAttributes if not all aria attributes should be considered.
    Example 1:
    \<div aria-label="test" \/\> returns true
    */
    const hasAriaAttributes = ({ elementNode, ignoreAttributes, tagName }) => isTag({ elementNode, tagName }) &&
        (
        // @ts-expect-error - TS7006 - Parameter 'nodeAttribute' implicitly has an 'any' type.
        elementNode === null || elementNode === void 0 ? void 0 : elementNode.attributes.some((nodeAttribute) => {
            var _a;
            const attributeName = (_a = nodeAttribute === null || nodeAttribute === void 0 ? void 0 : nodeAttribute.name) === null || _a === void 0 ? void 0 : _a.name;
            return !(ignoreAttributes === null || ignoreAttributes === void 0 ? void 0 : ignoreAttributes.includes(attributeName)) && attributeName.startsWith('aria-');
        }));
    /** This function checks if a given tag (tagName) in a node (elementNode) contains attribute that are not supported by the Gestalt alternative (supportedAttributes), and returns true if so.
    Example 1:
    \<div aria-label="test" \/\> returns true
    */
    const hasUnsupportedAttributes = ({ elementNode, tagName, supportedAttributes, }) => isTag({ elementNode, tagName }) &&
        (elementNode === null || elementNode === void 0 ? void 0 : elementNode.attributes.some(
        // @ts-expect-error - TS7006 - Parameter 'nodeAttribute' implicitly has an 'any' type.
        (nodeAttribute) => { var _a; return !supportedAttributes.includes((_a = nodeAttribute === null || nodeAttribute === void 0 ? void 0 : nodeAttribute.name) === null || _a === void 0 ? void 0 : _a.name); }));
    /** This function checks if a given tag (tagName) in a node (elementNode) contains an data-* attribute (attribute), and returns true if so.
    Example 1:
    \<div data-test-id="test" \/\> returns true
    */
    const hasDataAttributes = ({ elementNode, tagName }) => isTag({ elementNode, tagName }) &&
        (
        // @ts-expect-error - TS7006 - Parameter 'nodeAttribute' implicitly has an 'any' type.
        elementNode === null || elementNode === void 0 ? void 0 : elementNode.attributes.some((nodeAttribute) => { var _a; return (_a = nodeAttribute === null || nodeAttribute === void 0 ? void 0 : nodeAttribute.name) === null || _a === void 0 ? void 0 : _a.name.startsWith('data-'); }));
    /** This function returns the local component name, returning the alias.
    Example 1:
    import { Box } from 'gestalt // returns Box
    Example 2:
    import { Box as RenamedBox } from 'gestalt // returns RenamedBox
     */
    const getLocalComponentImportName = ({ importNode, componentName, }) => {
        var _a, _b;
        const namedImportsComponents = (_a = getNamedImportsComponents({ importNode })) !== null && _a !== void 0 ? _a : [];
        const componentNameMatch = namedImportsComponents.find((item) => item[0] === componentName);
        return (_b = (componentNameMatch && componentNameMatch[1])) !== null && _b !== void 0 ? _b : componentName;
    };
    /** This function checks if component is a Gestalt import and return true if so */
    const isGestaltComponent = ({ elementNode, gestaltImportNode, componentName, }) => {
        var _a, _b;
        const importedBoxName = (_b = (_a = getNamedImportsComponents({
            importNode: gestaltImportNode,
        })) === null || _a === void 0 ? void 0 : _a.find((importName) => importName[0] === componentName)) === null || _b === void 0 ? void 0 : _b[1];
        return importedBoxName === elementNode.name.name;
    };
    /** This function stores attributes/properties into an array store
     */
    const buildKeyValueTypeArray = ({ elementNode, nodeType }) => {
        if (nodeType === 'styleProperties') {
            // @ts-expect-error - TS7006 - Parameter 'stylePropertyNode' implicitly has an 'any' type.
            return elementNode.map((stylePropertyNode) => {
                const { key, type, value } = stylePropertyNode;
                return !key || value.value === undefined
                    ? { name: type, value: null, node: stylePropertyNode }
                    : { name: key.name, value: value.value, node: stylePropertyNode };
            });
        }
        if (nodeType === 'openingElementNode') {
            // @ts-expect-error - TS7006 - Parameter 'propertyNode' implicitly has an 'any' type.
            return elementNode.attributes.map((propertyNode) => {
                const { name, value } = propertyNode;
                return { name: name.name, value: value.value, node: propertyNode };
            });
        }
        return [{ name: undefined, value: undefined, node: undefined }];
    };
    /** This function returns props fixes and the associated messages
     */
    const buildValidatorResponsesFromProperties = ({ context, keyValueTypeArray, reducerCallbackFn,
    // @ts-expect-error - TS2740 - Type '{ name: string | null | undefined; value?: string | number | null | undefined; node: any; }' is missing the following properties from type 'readonly { node: any; prop?: string | number | null | undefined; message?: string | number | null | undefined; }[]': length, concat, join, slice, and 18 more. | TS2345 - Argument of type 'ReducerType' is not assignable to parameter of type '(previousValue: any[], currentValue: { name: string | null | undefined; value?: string | number | null | undefined; node: any; }, currentIndex: number, array: readonly { name: string | null | undefined; value?: string | ... 2 more ... | undefined; node: any; }[]) => any[]'.
     }) => keyValueTypeArray.reduce(reducerCallbackFn({ context }), []);

    /** This function updates the imports to include the new Gestalt component if needed. If there's no previous Gestalt import, it's preprended at the top of the file. It mantains aliased imports.
     */
    const updateGestaltImportFixer = ({ fixer, gestaltImportNode, importsToRemove, newComponentName, programNode, }) => {
        var _a;
        // if Gestalt is not imported: add new Gestalt import on top of the file
        if (!gestaltImportNode) {
            return fixer.insertTextBefore(programNode, `import { ${newComponentName} } from '@swipebox/morphe';\n`);
        }
        // if Gestalt is already imported: add new component if missing
        const namedImportsComponents = (_a = getNamedImportsComponents({
            importNode: gestaltImportNode,
        })) !== null && _a !== void 0 ? _a : [];
        const importsComponentsArray = [...namedImportsComponents];
        if (!(namedImportsComponents === null || namedImportsComponents === void 0 ? void 0 : namedImportsComponents.map((cmp) => cmp[0]).includes(newComponentName))) {
            importsComponentsArray.push([newComponentName, newComponentName]);
        }
        const filteredImportComponents = importsToRemove
            ? importsComponentsArray.filter((component) => !importsToRemove.includes(component[0]))
            : importsComponentsArray;
        const sortedImports = filteredImportComponents
            .map((cmp) => {
            if (cmp[0] === cmp[1])
                return cmp[0]; // import and local names match
            return `${cmp[0]} as ${cmp[1]}`; // import and local names don't match, keep alias
        })
            .sort()
            .join(', ');
        return fixer.replaceText(gestaltImportNode, `import { ${sortedImports} } from '@swipebox/morphe';`);
    };
    /** This function renames a given tag name inside a node: `tagName` is replaced with `newComponentName`
    Examples 1:
    "\<div\>\<\/div\>" if tagName="div" & newComponentName="Box" returns "\<Box\>\<\/Box\>"
    Examples 2:
    "\<div \/\>" if tagName="div" & newComponentName="Box" returns "\<Box \/\>""
    */
    const renameTagFixer = ({ context, elementNode, fixer, gestaltImportNode, newComponentName, tagName, }) => [elementNode.openingElement, elementNode.closingElement]
        .map((node) => {
        var _a, _b;
        if (!node)
            return undefined;
        const namedImportsComponents = (_a = getNamedImportsComponents({
            importNode: gestaltImportNode,
        })) !== null && _a !== void 0 ? _a : [];
        const componentNameMatch = namedImportsComponents.find((item) => item[0] === newComponentName);
        const replacedText = getTextNodeFromSourceCode({
            context,
            elementNode: node,
        }).replace(tagName, (_b = (componentNameMatch && componentNameMatch[1])) !== null && _b !== void 0 ? _b : newComponentName);
        return fixer.replaceText(node, replacedText);
    })
        .filter(Boolean);
    /** This function is a more complex version of renameTagFixer. It has the same tag replacement functionality, but it also rebuild the props in the opening tag to include a new prop. The new prop must be formatted as a string, p.e. `as="article"`
    Examples 1:
    "\<div\>\<\/div\>" if tagName="div", newComponentName="Box", and modifiedPropsString=`as="article"` returns "\<Box as="article"\>\<\/Box\>"
    */
    const renameTagWithPropsFixer = ({ context, elementNode, gestaltImportNode, fixer, modifiedPropsString, newComponentName, tagName, }) => {
        const finalNewComponentName = getLocalComponentImportName({
            importNode: gestaltImportNode,
            componentName: newComponentName,
        });
        const openingElement = getOpeningElement({ elementNode });
        const completeOpeningNode = `<${finalNewComponentName} ${modifiedPropsString}${openingElement.selfClosing ? ' /' : ''}>`;
        return [openingElement, getClosingElement({ elementNode })]
            .map((node, index) => {
            if (!node)
                return undefined;
            return index === 0
                ? fixer.replaceText(node, completeOpeningNode)
                : fixer.replaceText(node, getTextNodeFromSourceCode({ context, elementNode: node }).replace(tagName, finalNewComponentName));
        })
            .filter(Boolean);
    };

    const colorMap = {
        white: `color="default"`,
        '#fff': `color="default"`,
        '#ffffff': `color="default"`,
        '#0074e8': `color="infoBase|shopping|education"`,
        '#d7edff': `color="infoWeak"`,
        '#cc0000': `color="errorBase"`,
        '#ffe0e0': `color="errorWeak"`,
        '#bd5b00': `color="warningBase"`,
        '#ffe4c1': `color="warningWeak"`,
        '#008753': `color="successBase"`,
        '#c3f9c2': `color="successWeak"`,
        '#e60023': `color="primary|brand"`,
        '#e9e9e9': `color="secondary"`,
        '#767676': `color="tertiary"`,
        '#111111': `color="selected|inverse"`,
        transparent: `color="transparent"`,
        'rgba(51,51,51,.8)': `color="transparentDarkGray"`,
        '#e2e2e2': `color="lightWash"`,
        '#dadada': `color="darkWash"`,
    };
    const borderRadiusMap = {
        '50%': `rounding="circle"`,
        '999px': `rounding="circle"`,
    };
    const borderMap = {
        '#efefef 1px solid': `borderStyle="sm"`,
        '#eee 1px solid': `borderStyle="sm"`,
        '1px lightgray solid': `borderStyle="sm"`,
        '#efefef 2px solid': `borderStyle="lg"`,
        '#eee 2px solid': `borderStyle="lg"`,
        '2px lightgray solid': `borderStyle="lg"`,
    };
    const flexMap = {
        '1 1 auto': 'grow',
        '0 1 auto': 'shrink',
        '0 0 auto': 'none',
    };
    const kebabToCamelCase = ({ attribute }) => attribute.replace(/-([a-z])/gi, (s, group1) => group1.toUpperCase());
    function genBointLookup(propName, start, end = 12) {
        const lookupMap = {};
        for (let i = start; i <= end; i += 1) {
            const px = i * 4;
            let msg = `${propName}={${i}}`;
            // Special case for marginLeft and marginRight
            if (['marginLeft', 'marginRight'].includes(propName)) {
                const recommendedProp = propName === 'marginLeft' ? 'marginStart' : 'marginEnd';
                msg = `${recommendedProp}={${i}}`;
            }
            lookupMap[px] = msg;
            lookupMap[`${px}px`] = msg;
        }
        return lookupMap;
    }
    const genOpacityLookup = () => {
        const lookupMap = {};
        for (let i = 0; i <= 10; i += 1) {
            const val = i / 10; // Why not increment i by 0.1? Floats
            const msg = `opacity={${val}}`;
            lookupMap[val] = msg;
            lookupMap[`${val}`] = msg;
        }
        return lookupMap;
    };
    const marginLookup = genBointLookup('margin', -12);
    const marginBottomLookup = genBointLookup('marginBottom', -12);
    const marginLeftLookup = genBointLookup('marginLeft', -12);
    const marginRightLookup = genBointLookup('marginRight', -12);
    const marginTopLookup = genBointLookup('marginTop', -12);
    const opacityLookup = genOpacityLookup();
    const overflowLookup = {
        visible: `overflow="visible"`,
        hidden: `overflow="hidden"`,
        scroll: `overflow="scroll"`,
        auto: `overflow="auto"`,
    };
    const paddingLookup = genBointLookup('padding', 0);
    const validateBackgroundColor = (value) => 
    // @ts-expect-error - TS7053 - Element implicitly has an 'any' type because expression of type 'string' can't be used to index type '{ readonly white: "color=\"default\""; readonly '#fff': "color=\"default\""; readonly '#ffffff': "color=\"default\""; readonly '#0074e8': "color=\"infoBase|shopping|education\""; readonly '#d7edff': "color=\"infoWeak\""; ... 13 more ...; readonly '#dadada': "color=\"darkWash\""; }'.
    colorMap[value];
    const validateFlex = (value) => 
    // @ts-expect-error - TS7053 - Element implicitly has an 'any' type because expression of type 'string' can't be used to index type '{ readonly '1 1 auto': "grow"; readonly '0 1 auto': "shrink"; readonly '0 0 auto': "none"; }'. | TS7053 - Element implicitly has an 'any' type because expression of type 'string' can't be used to index type '{ readonly '1 1 auto': "grow"; readonly '0 1 auto': "shrink"; readonly '0 0 auto': "none"; }'.
    flexMap[value] ? `flex="${flexMap[value]}"` : undefined;
    const validateBorder = (value) => {
        var _a, _b;
        // If the value is a string:
        // 1) convert everything to lowerCase (css is case-insensitive)
        // 2) sort the values since some found uses have the wrong order
        const cleanValue = (_b = (_a = value === null || value === void 0 ? void 0 : value.toLowerCase) === null || _a === void 0 ? void 0 : _a.call(value).split(' ').sort().join(' ')) !== null && _b !== void 0 ? _b : value;
        // @ts-expect-error - TS7053 - Element implicitly has an 'any' type because expression of type 'string' can't be used to index type '{ readonly '#efefef 1px solid': "borderStyle=\"sm\""; readonly '#eee 1px solid': "borderStyle=\"sm\""; readonly '1px lightgray solid': "borderStyle=\"sm\""; readonly '#efefef 2px solid': "borderStyle=\"lg\""; readonly '#eee 2px solid': "borderStyle=\"lg\""; readonly '2px lightgray solid': "borderStyle=\"lg\""; }'.
        return borderMap[cleanValue];
    };
    const roundingLookup = genBointLookup('rounding', 0, 8);
    const validateBorderRadius = (value) => 
    // @ts-expect-error - TS7053 - Element implicitly has an 'any' type because expression of type 'string' can't be used to index type '{ readonly '50%': "rounding=\"circle\""; readonly '999px': "rounding=\"circle\""; }'. | TS7053 - Element implicitly has an 'any' type because expression of type 'string' can't be used to index type '{ readonly '50%': "rounding=\"circle\""; readonly '999px': "rounding=\"circle\""; }'.
    borderRadiusMap[value] ? borderRadiusMap[value] : roundingLookup[value];
    const validateBoxShadow = (value) => {
        // If the value is a string:
        // 1) strip out the rgba portion
        // 2) convert the pixel portion to only numbers
        // 3) If both pieces match, recommend borderStyle="shadow"
        // eslint-disable-next-line prefer-regex-literals
        const rgbaRegex = new RegExp(/rgba\(\s*(-?\d+|-?\d*\.\d+(?=%))(%?)\s*,\s*(-?\d+|-?\d*\.\d+(?=%))(\2)\s*,\s*(-?\d+|-?\d*\.\d+(?=%))(\2)\s*,\s*(-?\d+|-?\d*.\d+)\s*\)/, 'g');
        const rgbaPortion = value.match(rgbaRegex);
        const cleanRgbaPortion = rgbaPortion && (rgbaPortion === null || rgbaPortion === void 0 ? void 0 : rgbaPortion.length) > 0 ? rgbaPortion[0].replace(/ /g, '') : undefined;
        const rgbaMatch = cleanRgbaPortion && ['rgba(0,0,0,0.1)', 'rgba(0,0,0,.1)'].includes(cleanRgbaPortion);
        const pixelPortion = value.replace(rgbaRegex, '');
        const cleanPixelPortion = pixelPortion.replace(/px/g, '').replace(/ /g, '');
        const pixelsMatch = ['008'].includes(cleanPixelPortion);
        return rgbaMatch && pixelsMatch ? 'borderStyle="shadow"' : undefined;
    };
    const dimensionFormatting = ({ keyName, value }) => {
        if (typeof value === 'number')
            return `${keyName !== null && keyName !== void 0 ? keyName : ''}={${value}}`;
        if (value.endsWith('%'))
            return `${keyName !== null && keyName !== void 0 ? keyName : ''}="${value}"`;
        if (value.endsWith('px'))
            return `${keyName !== null && keyName !== void 0 ? keyName : ''}={${value.replace('px', '')}}`;
        return null;
    };

    /** This function returns the default messages for all change suggestions
     */
    const generateDefaultMessage = (prop) => prop ? `  Use prop \`${prop}\` instead` : '';
    const buildNoBoxDangerousStyleDuplicatesReducer = ({ context }) => {
        // This function is returned at the end with context in scope
        const noBoxDangerousStyleDuplicatesReducer = (accumulatorAlternatives, { name, node, value }) => {
            var _a, _b, _c, _d, _e, _f;
            const accumulatorAlternativesBuilder = [...accumulatorAlternatives];
            // This function manages all suggested alternatives, if existing
            const handleAlternative = ({ alternative, }) => {
                if (alternative) {
                    accumulatorAlternativesBuilder.push({
                        node,
                        prop: alternative,
                        message: generateDefaultMessage(alternative),
                    });
                }
            };
            // This function is guard clause for those opt-out props from ESLint configuration
            function includeKey(keyName) {
                var _a, _b;
                const { onlyKeys } = (_b = (_a = context === null || context === void 0 ? void 0 : context.options) === null || _a === void 0 ? void 0 : _a[0]) !== null && _b !== void 0 ? _b : {}; // Access options from ESLint configuration
                return !onlyKeys || onlyKeys.includes(keyName);
            }
            if (includeKey(name)) {
                switch (name) {
                    case 'alignContent':
                        handleAlternative({
                            alternative: [
                                'start',
                                'end',
                                'center',
                                'space-between',
                                'space-around',
                                'space-evenly',
                                'stretch',
                            ].includes(value)
                                ? `alignContent="${value.replace('space-', '')}"`
                                : undefined,
                        });
                        break;
                    case 'alignItems':
                        handleAlternative({
                            alternative: ['start', 'end', 'center', 'baseline', 'stretch'].includes(value)
                                ? `alignItems="${value}"`
                                : undefined,
                        });
                        break;
                    case 'alignSelf':
                        handleAlternative({
                            alternative: [
                                'auto',
                                'self-start',
                                'self-end',
                                'center',
                                'baseline',
                                'stretch',
                            ].includes(value)
                                ? `alignSelf="${value.replace('self-', '')}"`
                                : undefined,
                        });
                        break;
                    case 'backgroundColor':
                        handleAlternative({
                            alternative: validateBackgroundColor(typeof value === 'string' ? value : ''),
                        });
                        break;
                    case 'borderRadius':
                        handleAlternative({
                            alternative: validateBorderRadius(typeof value === 'string' ? value : ''),
                        });
                        break;
                    case 'border':
                        handleAlternative({
                            alternative: validateBorder(typeof value === 'string' ? value : ''),
                        });
                        break;
                    case 'boxShadow':
                        handleAlternative({
                            alternative: validateBoxShadow(typeof value === 'string' ? value : ''),
                        });
                        break;
                    case 'bottom':
                        handleAlternative({
                            alternative: ['0px', 0, '0'].includes(value) ? 'bottom' : undefined,
                        });
                        break;
                    case 'display':
                        handleAlternative({
                            alternative: ['none', 'flex', 'block', 'inline-block'].includes(value)
                                ? `display="${kebabToCamelCase({ attribute: value })}"`
                                : undefined,
                        });
                        break;
                    case 'flex':
                        handleAlternative({
                            alternative: validateFlex(value),
                        });
                        break;
                    case 'flexWrap':
                        handleAlternative({
                            alternative: value === 'wrap' ? 'wrap' : undefined,
                        });
                        break;
                    case 'justifyContent':
                        handleAlternative({
                            alternative: [
                                'flex-start',
                                'flex-end',
                                'center',
                                'space-between',
                                'space-around',
                                'space-evenly',
                            ].includes(value)
                                ? `justifyContent="${value.replace('flex-', '').replace('space-', '')}"`
                                : undefined,
                        });
                        break;
                    case 'left':
                        handleAlternative({
                            alternative: ['0px', 0, '0'].includes(value) ? 'left' : undefined,
                        });
                        break;
                    case 'right':
                        handleAlternative({
                            alternative: ['0px', 0, '0'].includes(value) ? 'right' : undefined,
                        });
                        break;
                    case 'top':
                        handleAlternative({
                            alternative: ['0px', 0, '0'].includes(value) ? 'top' : undefined,
                        });
                        break;
                    case 'margin':
                        handleAlternative({
                            alternative: value === 'auto' ? `margin="auto"` : marginLookup[value],
                        });
                        break;
                    case 'marginBottom':
                        handleAlternative({
                            alternative: value === 'auto' ? `marginBottom="auto"` : marginBottomLookup[value],
                        });
                        break;
                    case 'marginLeft':
                        handleAlternative({
                            alternative: value === 'auto' ? `marginStart="auto"` : marginLeftLookup[value],
                        });
                        break;
                    case 'marginRight':
                        handleAlternative({
                            alternative: value === 'auto' ? `marginEnd="auto"` : marginRightLookup[value],
                        });
                        break;
                    case 'marginTop':
                        handleAlternative({
                            alternative: value === 'auto' ? `marginTop="auto"` : marginTopLookup[value],
                        });
                        break;
                    case 'height':
                        handleAlternative({
                            alternative: dimensionFormatting({
                                keyName: (_b = (_a = node === null || node === void 0 ? void 0 : node.key) === null || _a === void 0 ? void 0 : _a.name) !== null && _b !== void 0 ? _b : '',
                                value,
                            }),
                        });
                        break;
                    case 'maxHeight':
                        handleAlternative({
                            alternative: dimensionFormatting({
                                keyName: (_d = (_c = node === null || node === void 0 ? void 0 : node.key) === null || _c === void 0 ? void 0 : _c.name) !== null && _d !== void 0 ? _d : '',
                                value,
                            }),
                        });
                        break;
                    case 'minHeight':
                        handleAlternative({
                            alternative: dimensionFormatting({
                                keyName: (_e = node === null || node === void 0 ? void 0 : node.key) === null || _e === void 0 ? void 0 : _e.name,
                                value,
                            }),
                        });
                        break;
                    case 'width':
                        handleAlternative({
                            alternative: dimensionFormatting({ keyName: name, value }),
                        });
                        break;
                    case 'maxWidth':
                        handleAlternative({
                            alternative: value === '100%' ? 'fit' : dimensionFormatting({ keyName: name, value }),
                        });
                        break;
                    case 'minWidth':
                        handleAlternative({
                            alternative: dimensionFormatting({
                                keyName: (_f = node === null || node === void 0 ? void 0 : node.key) === null || _f === void 0 ? void 0 : _f.name,
                                value,
                            }),
                        });
                        break;
                    case 'opacity':
                        handleAlternative({ alternative: opacityLookup[value] });
                        break;
                    case 'overflow':
                        handleAlternative({ alternative: overflowLookup[value] });
                        break;
                    case 'overflow-x':
                        handleAlternative({
                            alternative: value === 'scroll' ? `overflow="scrollX"` : undefined,
                        });
                        break;
                    case 'overflow-y':
                        handleAlternative({
                            alternative: value === 'scroll' ? `overflow="scrollY"` : undefined,
                        });
                        break;
                    case 'padding':
                        handleAlternative({ alternative: paddingLookup[value] });
                        break;
                    case 'position':
                        handleAlternative({
                            alternative: ['absolute', 'static', 'relative', 'fixed'].includes(value)
                                ? `position="${value}"`
                                : undefined,
                        });
                        break;
                    case 'role':
                        handleAlternative({ alternative: `role="${value}"` });
                        break;
                    case 'zIndex':
                        handleAlternative({
                            alternative: value ? `zIndex={new FixedZIndex(${value})}` : undefined,
                        });
                        break;
                }
            }
            return accumulatorAlternativesBuilder.filter((x) => x);
        };
        return noBoxDangerousStyleDuplicatesReducer;
    };

    /**
     * @fileoverview Prevent using dangerouslySetInlineStyle on Box for props that are already directly implemented
     *
     * Box supports some props already that are not widely known and instead are being
     * implemented with dangerouslySetInlineStyle. This linter checks for usage of already
     * available props as dangerous styles and suggests the alternative
     */
    const rule$f = {
        meta: {
            type: 'suggestion',
            docs: {
                description: 'Prevent using dangerouslySetInlineStyle on Box for props that are already directly implemented',
                category: 'Gestalt restrictions',
                recommended: false,
                url: 'https://gestalt.pinterest.systems/eslint%20plugin#gestaltno-box-dangerous-style-duplicates',
            },
            fixable: 'code',
            schema: [
                {
                    type: 'object',
                    properties: {
                        onlyKeys: {
                            type: 'array',
                            items: { type: 'string' },
                            uniqueItems: true,
                        },
                    },
                    additionalProperties: false,
                },
            ],
            messages: {
                disallowed: `Unnecessary Box dangerous styles found. https://gestalt.pinterest.systems/Box\n{{errorMessage}}`,
            },
        },
        create(context) {
            // @ts-expect-error - TS7034 - Variable 'programNode' implicitly has type 'any' in some locations where its type cannot be determined.
            let programNode;
            // @ts-expect-error - TS7034 - Variable 'gestaltImportNode' implicitly has type 'any' in some locations where its type cannot be determined.
            let gestaltImportNode;
            let isImportFixerExecuted = false;
            let addFixedZIndex = false;
            // @ts-expect-error - TS7006 - Parameter 'node' implicitly has an 'any' type.
            const importDeclarationFnc = (node) => {
                if (!node)
                    return;
                const isGestaltImportNode = hasImport({ importNode: node, path: 'gestalt' });
                if (!isGestaltImportNode)
                    return;
                gestaltImportNode = node;
            };
            // @ts-expect-error - TS7006 - Parameter 'node' implicitly has an 'any' type.
            const jSXOpeningElementFnc = (node) => {
                var _a, _b, _c, _d;
                // exit if Gestalt is not imported
                // @ts-expect-error - TS7005 - Variable 'gestaltImportNode' implicitly has an 'any' type.
                if (!gestaltImportNode)
                    return null;
                const isBox = isGestaltComponent({
                    elementNode: node,
                    gestaltImportNode,
                    componentName: 'Box',
                });
                // exit if not Box component
                if (!isBox)
                    return null;
                const attributeNode = getNodeFromPropName({
                    elementNode: node,
                    propName: 'dangerouslySetInlineStyle',
                });
                // exit if not dangerouslySetInlineStyle prop
                if (!attributeNode)
                    return null;
                // eslint-disable-next-line prefer-regex-literals
                const styleValuesRegex = new RegExp(/dangerouslySetInlineStyle={{[\s\S]*__style:[\s\S]*{([\s\S]+)}[\s\S]*}[\s\S]*}/, 'i');
                // eslint-disable-next-line prefer-regex-literals
                const ignoreCharsRegex = new RegExp(/\?|\+|\*|&|\$|\/|\|/g);
                const completeDangerouslySetInlineStyle = getTextNodeFromSourceCode({
                    context,
                    elementNode: attributeNode,
                });
                // some edge case characters make cleaning the string dangerouslySetInlineStyle highly complex, just messaging with options, not fixing
                const isFixable = !ignoreCharsRegex.test(completeDangerouslySetInlineStyle !== null && completeDangerouslySetInlineStyle !== void 0 ? completeDangerouslySetInlineStyle : '');
                // reconstructedDangerouslySetInlineStyle contains a string with the dangerouslySetInlineStyle styles
                let reconstructedDangerouslySetInlineStyle = isFixable
                    ? (_a = completeDangerouslySetInlineStyle
                        .replace(/\s/g, '') // remove all spaces
                        .match(styleValuesRegex)) === null || _a === void 0 ? void 0 : _a[1]
                    : ''; // match regex
                // 1st: Check if style is declared inline
                const inlineStyleProperties = getInlineDefinedStyles$1({ attributeNode });
                // 2nd: If style is not declared inline, check if style is declared in a variable
                let variableDefinedStyleProperties;
                if (!inlineStyleProperties && ((_c = (_b = attributeNode === null || attributeNode === void 0 ? void 0 : attributeNode.value) === null || _b === void 0 ? void 0 : _b.expression) === null || _c === void 0 ? void 0 : _c.name)) {
                    // Access the node of the variable -within scope- being passed
                    const variableNode = getVariableNodeInScopeFromName({
                        context,
                        nodeElement: node,
                        name: attributeNode.value.expression.name,
                    });
                    variableDefinedStyleProperties = getVariableDefinedStyles$1({ variableNode });
                }
                const styleProperties = inlineStyleProperties !== null && inlineStyleProperties !== void 0 ? inlineStyleProperties : variableDefinedStyleProperties;
                // exit if style properties are not found
                if (!styleProperties)
                    return null;
                // Check if there are Gestalt alternatives to the style properties to suggest/autofix
                const validatorResponse = buildValidatorResponsesFromProperties({
                    context,
                    keyValueTypeArray: buildKeyValueTypeArray({
                        elementNode: styleProperties,
                        nodeType: 'styleProperties',
                    }),
                    reducerCallbackFn: buildNoBoxDangerousStyleDuplicatesReducer,
                });
                // exit if there are not style properties alternatives to suggest/autofix
                if (!validatorResponse.map((a) => !!a.prop).filter(Boolean).length)
                    return null;
                const newPropsToAddToBox = validatorResponse === null || validatorResponse === void 0 ? void 0 : validatorResponse.map((alternative) => {
                    if (typeof alternative.prop === 'string' && alternative.prop.startsWith('zIndex')) {
                        addFixedZIndex = true;
                    }
                    return alternative.prop;
                }).sort().join(' ');
                const attributesToRemoveFromDangerouslySetInlineStyle = isFixable
                    ? validatorResponse.map((alternative) => getTextNodeFromSourceCode({ context, elementNode: alternative.node }).replace(/\s/g, ''))
                    : [];
                const errorMessage = validatorResponse.map((alternative) => alternative.message).join('\n');
                // remove attributes for which there's a Gestalt alternative being suggested/fixes
                if (isFixable) {
                    attributesToRemoveFromDangerouslySetInlineStyle.forEach((attribute) => {
                        reconstructedDangerouslySetInlineStyle = reconstructedDangerouslySetInlineStyle === null || reconstructedDangerouslySetInlineStyle === void 0 ? void 0 : reconstructedDangerouslySetInlineStyle.replace(attribute, '');
                    });
                }
                const isDangerouslySetInlineStyleEmptyAfterFix = styleProperties.length - validatorResponse.length === 0;
                const dangerouslySetInlineStyle = isDangerouslySetInlineStyleEmptyAfterFix || !isFixable
                    ? '' // optimization, prop unused and removed
                    : `dangerouslySetInlineStyle={{ __style: { ${(_d = reconstructedDangerouslySetInlineStyle === null || reconstructedDangerouslySetInlineStyle === void 0 ? void 0 : reconstructedDangerouslySetInlineStyle.replace(/,+/g, ',').replace(/^,/, '').replace(/,$/, '').replace(/[,]/g, ', ').replace(/[:]/g, ': ')) !== null && _d !== void 0 ? _d : ''} } }}`;
                const reconstructedBoxProps = `${newPropsToAddToBox} ${dangerouslySetInlineStyle !== null && dangerouslySetInlineStyle !== void 0 ? dangerouslySetInlineStyle : ''}`;
                const builtProps = isFixable
                    ? buildProps({
                        context,
                        elementNode: node,
                        propsToAdd: isDangerouslySetInlineStyleEmptyAfterFix
                            ? newPropsToAddToBox
                            : reconstructedBoxProps,
                        propsToRemove: ['dangerouslySetInlineStyle'],
                    })
                    : '';
                return context.report({
                    node,
                    messageId: 'disallowed',
                    data: { errorMessage },
                    fix: isFixable
                        ? // @ts-expect-error - TS7006 - Parameter 'fixer' implicitly has an 'any' type.
                            (fixer) => {
                                const tagFixers = renameTagWithPropsFixer({
                                    context,
                                    elementNode: node,
                                    fixer,
                                    // @ts-expect-error - TS7005 - Variable 'gestaltImportNode' implicitly has an 'any' type.
                                    gestaltImportNode,
                                    newComponentName: 'Box',
                                    modifiedPropsString: builtProps,
                                    tagName: 'Box',
                                });
                                const importFixers = updateGestaltImportFixer({
                                    fixer,
                                    // @ts-expect-error - TS7005 - Variable 'gestaltImportNode' implicitly has an 'any' type.
                                    gestaltImportNode,
                                    newComponentName: 'FixedZIndex',
                                    // @ts-expect-error - TS7005 - Variable 'programNode' implicitly has an 'any' type.
                                    programNode,
                                });
                                const fixers = addFixedZIndex && !isImportFixerExecuted ? [...tagFixers, importFixers] : tagFixers;
                                isImportFixerExecuted = true;
                                return fixers;
                            }
                        : null,
                });
            };
            return {
                // @ts-expect-error - TS7006 - Parameter 'node' implicitly has an 'any' type.
                Program: (node) => {
                    programNode = node;
                },
                ImportDeclaration: importDeclarationFnc,
                JSXOpeningElement: jSXOpeningElementFnc,
            };
        },
    };

    /**
     * @fileoverview Error on disallowed props on `Box`
     */
    const allowedBaseProps = [
        // React / DOM
        'id',
        'key',
        'onAnimationEnd',
        'onAnimationIteration',
        'onAnimationStart',
        'onBlur',
        'onClick',
        'onContextMenu',
        'onDblClick',
        'onDoubleClick',
        'onDrag',
        'onDragEnd',
        'onDragEnter',
        'onDragExit',
        'onDragLeave',
        'onDragOver',
        'onDragStart',
        'onDrop',
        'onFocus',
        'onKeyDown',
        'onKeyPress',
        'onKeyUp',
        'onMouseDown',
        'onMouseEnter',
        'onMouseLeave',
        'onMouseMove',
        'onMouseOut',
        'onMouseOver',
        'onMouseUp',
        'onScroll',
        'onSelect',
        'onTouchCancel',
        'onTouchEnd',
        'onTouchMove',
        'onTouchStart',
        'onTransitionEnd',
        'onTransitionStart',
        'onWheel',
        'ref',
        'tabIndex',
        // Box specific
        'dangerouslySetInlineStyle',
        'display',
        'column',
        'direction',
        'smDisplay',
        'smColumn',
        'smDirection',
        'mdDisplay',
        'mdColumn',
        'mdDirection',
        'lgDisplay',
        'lgColumn',
        'lgDirection',
        'alignContent',
        'alignItems',
        'smAlignItems',
        'mdAlignItems',
        'lgAlignItems',
        'alignSelf',
        'as',
        'bottom',
        'borderStyle',
        'color',
        'fit',
        'flex',
        'height',
        'justifyContent',
        'left',
        'margin',
        'marginTop',
        'marginBottom',
        'marginStart',
        'marginEnd',
        'smMargin',
        'smMarginTop',
        'smMarginBottom',
        'smMarginStart',
        'smMarginEnd',
        'mdMargin',
        'mdMarginTop',
        'mdMarginBottom',
        'mdMarginStart',
        'mdMarginEnd',
        'lgMargin',
        'lgMarginTop',
        'lgMarginBottom',
        'lgMarginStart',
        'lgMarginEnd',
        'maxHeight',
        'maxWidth',
        'minHeight',
        'minWidth',
        'opacity',
        'overflow',
        'padding',
        'smPadding',
        'mdPadding',
        'lgPadding',
        'paddingX',
        'smPaddingX',
        'mdPaddingX',
        'lgPaddingX',
        'paddingY',
        'smPaddingY',
        'mdPaddingY',
        'lgPaddingY',
        'position',
        'right',
        'rounding',
        'top',
        'width',
        'wrap',
        'userSelect',
        'role',
        'zIndex',
    ];
    const allowedPrefixProps = ['data-', 'aria-'];
    const errorMessage$3 = (props, localBoxName) => `${props.length === 1 ? `${props[0]} is` : `${props.join(', ')} are`} not allowed on Box${localBoxName !== 'Box' ? ` (imported as ${localBoxName})` : ''}. Please see https://gestalt.pinterest.systems/Box for all allowed props.`;
    const rule$e = {
        meta: {
            type: 'suggestion',
            docs: {
                description: `Don't allow props different from the officially-supported Box props and the allowed-list of passthrough React / DOM props`,
                category: 'Gestalt restrictions',
                recommended: false,
                url: 'https://gestalt.pinterest.systems/eslint%20plugin#gestaltno-box-disallowed-props',
            },
            schema: [
                {
                    type: 'object',
                    additionalProperties: false,
                },
            ],
        },
        create(context) {
            let localBoxName = null;
            return {
                // @ts-expect-error - TS7006 - Parameter 'decl' implicitly has an 'any' type.
                ImportDeclaration(decl) {
                    var _a, _b;
                    if (decl.source.value !== 'gestalt') {
                        return;
                    }
                    // @ts-expect-error - TS7006 - Parameter 'node' implicitly has an 'any' type.
                    localBoxName = (_b = (_a = decl.specifiers.find((node) => node.imported.name === 'Box')) === null || _a === void 0 ? void 0 : _a.local) === null || _b === void 0 ? void 0 : _b.name;
                },
                // @ts-expect-error - TS7006 - Parameter 'node' implicitly has an 'any' type.
                JSXOpeningElement(node) {
                    var _a;
                    if (!localBoxName || ((_a = node === null || node === void 0 ? void 0 : node.name) === null || _a === void 0 ? void 0 : _a.name) !== localBoxName) {
                        return;
                    }
                    const disallowedProps = Object.keys(node.attributes)
                        .map((key) => { var _a, _b; return (_b = (_a = node.attributes[key]) === null || _a === void 0 ? void 0 : _a.name) === null || _b === void 0 ? void 0 : _b.name; })
                        .filter((propName) => propName &&
                        // @ts-expect-error - TS2345 - Argument of type 'string' is not assignable to parameter of type '"ref" | "column" | "alignItems" | "key" | "color" | "overflow" | "display" | "id" | "onBlur" | "onClick" | "onFocus" | "rounding" | "tabIndex" | "role" | "onKeyDown" | "onKeyPress" | ... 98 more ... | "onTransitionStart"'.
                        !allowedBaseProps.includes(propName) &&
                        !allowedPrefixProps.some((allowedPrefixProp) => propName.startsWith(allowedPrefixProp)));
                    if (disallowedProps.length) {
                        const message = errorMessage$3(disallowedProps, localBoxName !== null && localBoxName !== void 0 ? localBoxName : '');
                        context.report(node, message);
                    }
                },
            };
        },
    };

    /**
     * @fileoverview Disallow marginLeft/marginRight on Box
     *
     * In order to have consistent usage of marginLeft/marginRight on Box in pinboard,
     * we update all of them to marginStart/marginEnd
     */
    const disallowedProps = [
        'marginLeft',
        'smMarginLeft',
        'mdMarginLeft',
        'lgMarginLeft',
        'marginRight',
        'smMarginRight',
        'mdMarginRight',
        'lgMarginRight',
    ];
    const errorMessage$2 = 'marginLeft/marginRight have been deprecated. Please use marginStart/marginEnd to support Right-to-Left (RTL)\nhttps://gestalt.pinterest.systems/Box';
    const rule$d = {
        meta: {
            type: 'suggestion',
            docs: {
                description: 'Enforce usage of Right-to-Left (RTL)-compliant marginStart/marginEnd over marginLeft/marginRight',
                category: 'Deprecated ESlint rules',
                recommended: false,
                url: 'https://gestalt.pinterest.systems/eslint%20plugin#gestaltno-box-marginleft-marginright',
            },
            schema: [
                {
                    type: 'object',
                    additionalProperties: false,
                },
            ],
        },
        create(context) {
            let importedComponent = false;
            return {
                // @ts-expect-error - TS7006 - Parameter 'decl' implicitly has an 'any' type.
                ImportDeclaration(decl) {
                    if (decl.source.value !== 'gestalt') {
                        return;
                    }
                    // @ts-expect-error - TS7006 - Parameter 'node' implicitly has an 'any' type.
                    importedComponent = decl.specifiers.some((node) => node.imported.name === 'Box');
                },
                // @ts-expect-error - TS7006 - Parameter 'node' implicitly has an 'any' type.
                JSXOpeningElement(node) {
                    if (!importedComponent) {
                        return;
                    }
                    const isMarginLeftRightAttribute = Object.entries(node.attributes).find(([_key, value]) => disallowedProps.includes(value && value.name && value.name.name));
                    // No marginLeft or marginRight attributes on Box
                    if (isMarginLeftRightAttribute) {
                        context.report(node, errorMessage$2);
                    }
                },
            };
        },
    };

    /**
     * @fileoverview Error on useless props on `Box`
     */
    const errorMessages = {
        fit: '`fit` sets `maxWidth`, so `maxWidth` should not be specified when `fit` is used',
        flex: '`direction`, `smDirection`, `mdDirection`, `lgDirection`, and `wrap` must be used with `display="flex", or dangerously set display of "inline-flex", "inline-grid", or "grid"`',
    };
    const displayPropNames = ['display', 'smDisplay', 'mdDisplay', 'lgDisplay'];
    const flexPropNames = [
        'alignContent',
        'alignItems',
        'direction',
        'justifyContent',
        'wrap',
        `lgDirection`,
        `mdDirection`,
        `smDirection`,
    ];
    const dangerousFlexGridDisplays = ['inline-flex', 'grid', 'inline-grid'];
    // @ts-expect-error - TS7006 - Parameter 'attributeName' implicitly has an 'any' type.
    function getAttributeName(attributeName) {
        return attributeName === null || attributeName === void 0 ? void 0 : attributeName.name;
    }
    function getExpressionValues(valueExpression) {
        return [valueExpression.consequent, valueExpression.alternate].map((option) => option.value);
    }
    // @ts-expect-error - TS7006 - Parameter 'attributeValue' implicitly has an 'any' type.
    function getAttributeValue(attributeValue) {
        const staticValue = attributeValue === null || attributeValue === void 0 ? void 0 : attributeValue.value;
        const isBooleanShorthand = attributeValue === null;
        if (staticValue || isBooleanShorthand) {
            return staticValue;
        }
        const valueExpression = attributeValue.expression;
        // ternary
        if (valueExpression.type === 'ConditionalExpression') {
            return getExpressionValues(valueExpression);
        }
        // variable
        if (valueExpression.type === 'Identifier') {
            // This could be a variable defined within the component/file,
            // or it could be imported from elsewhere: we don't know. If needed in the future,
            // we could check to see if the variable is defined in this file, and therefore
            // check the value. However, as of Aug '21 there are only two instances of `display`
            // using a variable in Pinboard, and both are passed-in props, so we can't know
            // the values. For now we'll give variables the benefit of the doubt and treat them
            // as 'flex' so we don't throw unnecessary errors.
            return 'flex';
        }
        return undefined;
    }
    function getDangerouslySetStyles(attributeValue) {
        var _a, _b, _c;
        const valueExpression = attributeValue.expression;
        const styleObject = (_a = valueExpression === null || valueExpression === void 0 ? void 0 : valueExpression.properties) === null || _a === void 0 ? void 0 : _a.find(({ key }) => key.name === '__style');
        if (!styleObject) {
            return null;
        }
        return (_c = (_b = styleObject.value) === null || _b === void 0 ? void 0 : _b.properties) === null || _c === void 0 ? void 0 : _c.reduce((acc, { key, value }) => (Object.assign(Object.assign({}, acc), { [key === null || key === void 0 ? void 0 : key.name]: value })), {});
    }
    function hasDangerouslySetFlexDisplay(stylesObject) {
        var _a;
        if (!stylesObject || !stylesObject.display) {
            return false;
        }
        const displayValue = (_a = stylesObject.display.value) !== null && _a !== void 0 ? _a : getExpressionValues(stylesObject.display);
        if (!displayValue) {
            return false;
        }
        return Array.isArray(displayValue)
            ? displayValue.some((value) => dangerousFlexGridDisplays.includes(value))
            : dangerousFlexGridDisplays.includes(displayValue);
    }
    const rule$c = {
        meta: {
            type: 'suggestion',
            docs: {
                description: `Don't allow useless props combinations on Box`,
                category: 'Gestalt restrictions',
                recommended: false,
                url: 'https://gestalt.pinterest.systems/eslint%20plugin#gestaltno-box-useless-props',
            },
            schema: [
                {
                    type: 'object',
                    additionalProperties: false,
                },
            ],
        },
        create(context) {
            let localBoxName = false;
            return {
                // @ts-expect-error - TS7006 - Parameter 'decl' implicitly has an 'any' type.
                ImportDeclaration(decl) {
                    var _a, _b;
                    if (decl.source.value !== 'gestalt') {
                        return;
                    }
                    // @ts-expect-error - TS7006 - Parameter 'node' implicitly has an 'any' type.
                    localBoxName = (_b = (_a = decl.specifiers.find((node) => node.imported.name === 'Box')) === null || _a === void 0 ? void 0 : _a.local) === null || _b === void 0 ? void 0 : _b.name;
                },
                // @ts-expect-error - TS7006 - Parameter 'node' implicitly has an 'any' type.
                JSXOpeningElement(node) {
                    var _a;
                    if (!localBoxName || ((_a = node === null || node === void 0 ? void 0 : node.name) === null || _a === void 0 ? void 0 : _a.name) !== localBoxName) {
                        return;
                    }
                    // @ts-expect-error - TS7031 - Binding element 'name' implicitly has an 'any' type. | TS7031 - Binding element 'value' implicitly has an 'any' type.
                    const props = node.attributes.map(({ name, value }) => ({
                        name,
                        value,
                    }));
                    // @ts-expect-error - TS7031 - Binding element 'name' implicitly has an 'any' type.
                    const propNames = props.map(({ name }) => getAttributeName(name));
                    // FIT - MAX WIDTH
                    const hasFit = propNames.includes('fit');
                    const hasMaxWidth = propNames.includes('maxWidth');
                    if (hasFit && hasMaxWidth) {
                        context.report(node, errorMessages.fit);
                    }
                    // FLEX PROPS
                    // @ts-expect-error - TS7031 - Binding element 'name' implicitly has an 'any' type.
                    const displayProps = props.filter(({ name }) => 
                    // @ts-expect-error - TS2345 - Argument of type 'string | null | undefined' is not assignable to parameter of type 'string'.
                    displayPropNames.includes(getAttributeName(name)));
                    // @ts-expect-error - TS7031 - Binding element 'value' implicitly has an 'any' type.
                    const isFlexDisplay = displayProps.some(({ value }) => {
                        const propValue = getAttributeValue(value);
                        return Array.isArray(propValue) ? propValue.includes('flex') : propValue === 'flex';
                    });
                    const dangerouslySetInlineStyleProp = props.find(
                    // @ts-expect-error - TS7031 - Binding element 'name' implicitly has an 'any' type.
                    ({ name }) => getAttributeName(name) === 'dangerouslySetInlineStyle');
                    const isDangerousFlexDisplay = dangerouslySetInlineStyleProp
                        ? hasDangerouslySetFlexDisplay(getDangerouslySetStyles(dangerouslySetInlineStyleProp.value))
                        : false;
                    const hasFlexProps = flexPropNames.some((prop) => propNames.includes(prop));
                    if (!(isFlexDisplay || isDangerousFlexDisplay) && hasFlexProps) {
                        context.report(node, errorMessages.flex);
                    }
                },
            };
        },
    };

    /**
     * @fileoverview Disallow medium form fields
     *
     * In order to have consistent form fields in pinboard, we update all of their sizes to large and disallow medium
     */
    const rule$b = {
        meta: {
            type: 'suggestion',
            docs: {
                description: 'Disallow medium form fields',
                category: 'Gestalt restrictions',
                recommended: false,
                url: 'https://gestalt.pinterest.systems/eslint%20plugin#gestaltno-medium-formfields',
            },
            schema: [
                {
                    type: 'object',
                    additionalProperties: false,
                },
            ],
        },
        create(context) {
            let importedComponent = false;
            // @ts-expect-error - TS7034 - Variable 'localIdentifierName' implicitly has type 'any' in some locations where its type cannot be determined.
            let localIdentifierName;
            const componentNames = ['SearchField', 'SelectList', 'TextField', 'ComboBox'];
            return {
                // @ts-expect-error - TS7006 - Parameter 'decl' implicitly has an 'any' type.
                ImportDeclaration(decl) {
                    if (decl.source.value !== 'gestalt') {
                        return;
                    }
                    // @ts-expect-error - TS7006 - Parameter 'node' implicitly has an 'any' type.
                    importedComponent = decl.specifiers.some((node) => {
                        const isValidComponent = componentNames.includes(node.imported.name);
                        if (isValidComponent) {
                            localIdentifierName = node.local.name;
                        }
                        return isValidComponent;
                    });
                },
                // @ts-expect-error - TS7006 - Parameter 'node' implicitly has an 'any' type.
                JSXOpeningElement(node) {
                    // @ts-expect-error - TS7005 - Variable 'localIdentifierName' implicitly has an 'any' type.
                    if (!importedComponent || localIdentifierName !== node.name.name) {
                        return;
                    }
                    const sizeAttribute = Object.entries(node.attributes).find(([_key, value]) => value && value.name && value.name.name === 'size');
                    // No size defined or size is not "lg"
                    // @ts-expect-error - TS2571 - Object is of type 'unknown'.
                    if (!sizeAttribute || sizeAttribute[1].value.value === 'md') {
                        context.report(node, 'Gestalt form fields should always have size="lg" set on them');
                    }
                },
            };
        },
    };

    /**
     * @fileoverview Disallow role-link on Gestalt components
     *
     * We do not allow role='link' on Button, TapArea, and IconButton.
     * Pinboard alternative with additional functionalityp must be used instead.
     */
    const rule$a = {
        meta: {
            type: 'suggestion',
            docs: {
                description: 'Disallow role-link on Gestalt components',
                category: 'Deprecated ESlint rules',
                recommended: false,
                url: 'https://gestalt.pinterest.systems/eslint%20plugin#gestaltno-role-link-components',
            },
            schema: [
                {
                    type: 'object',
                    additionalProperties: false,
                },
            ],
        },
        create(context) {
            let importedComponent = false;
            // @ts-expect-error - TS7034 - Variable 'importedName' implicitly has type 'any' in some locations where its type cannot be determined.
            let importedName;
            return {
                // @ts-expect-error - TS7006 - Parameter 'decl' implicitly has an 'any' type.
                ImportDeclaration(decl) {
                    if (decl.source.value !== 'gestalt') {
                        return;
                    }
                    // @ts-expect-error - TS7006 - Parameter 'node' implicitly has an 'any' type.
                    importedComponent = decl.specifiers.some((node) => {
                        importedName = node.imported.name;
                        return ['Button', 'TapArea', 'IconButton'].includes(node.imported.name);
                    });
                },
                // @ts-expect-error - TS7006 - Parameter 'node' implicitly has an 'any' type.
                JSXOpeningElement(node) {
                    if (!importedComponent) {
                        return;
                    }
                    const isRoleLink = Object.entries(node.attributes).find(([_key, value]) => value &&
                        value.name &&
                        value.name.name === 'role' &&
                        value.value &&
                        value.value.value === 'link');
                    if (isRoleLink) {
                        context.report(node, 
                        // @ts-expect-error - TS7005 - Variable 'importedName' implicitly has an 'any' type. | TS7005 - Variable 'importedName' implicitly has an 'any' type.
                        `${importedName} Components with role-link are disallowed in Pinboard. Please use app/common/react/ui/${importedName}Link.tsx instead.`);
                    }
                },
            };
        },
    };

    /**
     * @fileoverview Prevent spreading props in Gestalt components to enable AST codemods and usage-metrics scripts.
     */
    const rule$9 = {
        meta: {
            type: 'suggestion',
            docs: {
                description: 'Prevent spreading props in Gestalt components to enable AST codemods and usage-metrics scripts.',
                category: 'Gestalt alternatives',
                recommended: true,
                url: 'https://gestalt.pinterest.systems/eslint%20plugin#gestaltno-spread-props',
            },
            fixable: 'code',
            schema: [],
            messages: {
                disallowed: `Prop spreading in Gestalt component {{ name }} is forbidden, write your props out instead. {{ autofix }}`,
            },
        },
        create(context) {
            // @ts-expect-error - TS7034 - Variable 'gestaltImportNode' implicitly has type 'any' in some locations where its type cannot be determined.
            let gestaltImportNode;
            // @ts-expect-error - TS7006 - Parameter 'node' implicitly has an 'any' type.
            const importDeclarationFnc = (node) => {
                if (!node)
                    return;
                const isGestaltImportNode = hasImport({ importNode: node, path: 'gestalt' });
                if (!isGestaltImportNode)
                    return;
                gestaltImportNode = node;
            };
            // @ts-expect-error - TS7006 - Parameter 'nodeAttribute' implicitly has an 'any' type.
            const jSXSpreadAttributeFnc = (nodeAttribute) => {
                // @ts-expect-error - TS7005 - Variable 'gestaltImportNode' implicitly has an 'any' type.
                if (!gestaltImportNode) {
                    return null;
                }
                const importedComponents = getNamedImportsComponents({ importNode: gestaltImportNode });
                // access the component with spread props
                const componentName = getComponentNameFromAttribute({ nodeAttribute });
                const isGestaltComponent = importedComponents === null || importedComponents === void 0 ? void 0 : importedComponents.map((cmp) => cmp[1]).includes(componentName);
                if (!isGestaltComponent) {
                    return null;
                }
                // access the node of the variable -within scope- being spread
                const declaredVariableNode = getVariableNodeInScopeFromName({
                    context,
                    nodeElement: nodeAttribute,
                    name: nodeAttribute.argument.name,
                });
                // check if the variable in scope is a key/value object from where retrieve props
                const isFixable = !!getPropertiesFromVariable({ variableNode: declaredVariableNode });
                return context.report({
                    node: nodeAttribute,
                    messageId: 'disallowed',
                    data: {
                        name: componentName,
                        autofix: isFixable ? 'Autofix available' : '',
                    },
                    fix: isFixable
                        ? // @ts-expect-error - TS7006 - Parameter 'fixer' implicitly has an 'any' type.
                            (fixer) => {
                                const componentPropsString = buildPropsFromKeyValuesVariable({
                                    context,
                                    variableNode: declaredVariableNode,
                                });
                                return fixer.replaceText(nodeAttribute, componentPropsString);
                            }
                        : () => { },
                });
            };
            return {
                ImportDeclaration: importDeclarationFnc,
                JSXSpreadAttribute: jSXSpreadAttributeFnc,
            };
        },
    };

    /**
     * @fileoverview Error on use a <Icon icon="workflow-status-[...]" size={16} />, and suggest use
     * <Status /> component rather than <Icon />
     */
    const disallowedMatch = [
        { icon: 'workflow-status-in-progress', color: 'success' },
        { icon: 'workflow-status-ok', color: 'success' },
        { icon: 'workflow-status-problem', color: 'error' },
        { icon: 'workflow-status-warning', color: 'warning' },
    ];
    const errorMessage$1 = 'Icons where `workflow-status-[...]` and matching color should be replaced for the Status Component. https://gestalt.pinterest.systems/web/status';
    const rule$8 = {
        meta: {
            type: 'suggestion',
            docs: {
                description: 'Prevent the use of Icon that can be replaced with Status.',
                category: 'Gestalt restrictions',
                recommended: true,
                url: 'https://gestalt.pinterest.systems/eslint%20plugin#gestaltno-workflow-status-icon',
            },
            schema: [
                {
                    type: 'object',
                    additionalProperties: false,
                },
            ],
            messages: {
                disallowed: errorMessage$1,
            },
        },
        create(context) {
            // @ts-expect-error - TS7034 - Variable 'gestaltImportNode' implicitly has type 'any' in some locations where its type cannot be determined.
            let gestaltImportNode;
            let componentName = 'Icon';
            const matchValues = (node) => {
                // @ts-expect-error - TS2347 - Untyped function calls may not accept type arguments.
                const reducedPropValues = node.attributes.reduce(
                // @ts-expect-error - TS7006 - Parameter 'acc' implicitly has an 'any' type. | TS7031 - Binding element 'name' implicitly has an 'any' type. | TS7031 - Binding element 'value' implicitly has an 'any' type.
                (acc, { name, value }) => {
                    var _a;
                    const newAcc = Object.assign({}, acc);
                    newAcc[name === null || name === void 0 ? void 0 : name.name] = (value === null || value === void 0 ? void 0 : value.value) || ((_a = value === null || value === void 0 ? void 0 : value.expression) === null || _a === void 0 ? void 0 : _a.value);
                    return newAcc;
                }, {});
                const isDisallowedMatch = disallowedMatch.some(({ icon, color }) => icon === (reducedPropValues === null || reducedPropValues === void 0 ? void 0 : reducedPropValues.icon) &&
                    color === (reducedPropValues === null || reducedPropValues === void 0 ? void 0 : reducedPropValues.color) &&
                    ((reducedPropValues === null || reducedPropValues === void 0 ? void 0 : reducedPropValues.size) === 16 || (reducedPropValues === null || reducedPropValues === void 0 ? void 0 : reducedPropValues.size) === undefined));
                if (!isDisallowedMatch)
                    return null;
                return node;
            };
            const importDeclarationFnc = (node) => {
                var _a, _b, _c;
                if (!node)
                    return;
                const isGestaltImportNode = hasImport({ importNode: node, path: 'gestalt' });
                if (!isGestaltImportNode)
                    return;
                componentName =
                    // @ts-expect-error - TS7006 - Parameter 'item' implicitly has an 'any' type.
                    ((_c = (_b = (_a = node === null || node === void 0 ? void 0 : node.specifiers) === null || _a === void 0 ? void 0 : _a.find((item) => { var _a; return ((_a = item === null || item === void 0 ? void 0 : item.imported) === null || _a === void 0 ? void 0 : _a.name) === 'Icon'; })) === null || _b === void 0 ? void 0 : _b.local) === null || _c === void 0 ? void 0 : _c.name) || 'Icon';
                gestaltImportNode = node;
            };
            const jSXOpeningElementFnc = (node) => {
                // exit if Gestalt is not imported
                // @ts-expect-error - TS7005 - Variable 'gestaltImportNode' implicitly has an 'any' type.
                if (!gestaltImportNode)
                    return null;
                const isIcon = isGestaltComponent({
                    elementNode: node,
                    gestaltImportNode,
                    componentName: 'Icon',
                });
                // exit if not Icon component
                if (!isIcon)
                    return null;
                const isMatchProps = hasAttributes({
                    elementNode: node,
                    tagName: componentName,
                    attributes: ['icon', 'color'],
                });
                // exit if not have correct props
                if (!isMatchProps)
                    return null;
                const isMatchAttributesValues = matchValues(node);
                // exit if not have correct props and values
                if (!isMatchAttributesValues)
                    return null;
                return context.report({
                    node,
                    messageId: 'disallowed',
                });
            };
            return {
                ImportDeclaration: importDeclarationFnc,
                JSXOpeningElement: jSXOpeningElementFnc,
            };
        },
    };

    // File is autogenerated
    // Do not edit directly
    // Generated on Tue, 03 Feb 2026 03:55:25 GMT
    var constants = Object.freeze({
      TOKEN_COLOR_RED_PUSHPIN_0: 'var(--color-red-pushpin-0)',
      TOKEN_COLOR_RED_PUSHPIN_50: 'var(--color-red-pushpin-50)',
      TOKEN_COLOR_RED_PUSHPIN_100: 'var(--color-red-pushpin-100)',
      TOKEN_COLOR_RED_PUSHPIN_200: 'var(--color-red-pushpin-200)',
      TOKEN_COLOR_RED_PUSHPIN_300: 'var(--color-red-pushpin-300)',
      TOKEN_COLOR_RED_PUSHPIN_400: 'var(--color-red-pushpin-400)',
      TOKEN_COLOR_RED_PUSHPIN_450: 'var(--color-red-pushpin-450)',
      TOKEN_COLOR_RED_PUSHPIN_500: 'var(--color-red-pushpin-500)',
      TOKEN_COLOR_RED_PUSHPIN_600: 'var(--color-red-pushpin-600)',
      TOKEN_COLOR_RED_PUSHPIN_700: 'var(--color-red-pushpin-700)',
      TOKEN_COLOR_RED_PUSHPIN_800: 'var(--color-red-pushpin-800)',
      TOKEN_COLOR_RED_PUSHPIN_900: 'var(--color-red-pushpin-900)',
      TOKEN_COLOR_PINK_FLAMINGLOW_0: 'var(--color-pink-flaminglow-0)',
      TOKEN_COLOR_PINK_FLAMINGLOW_50: 'var(--color-pink-flaminglow-50)',
      TOKEN_COLOR_PINK_FLAMINGLOW_100: 'var(--color-pink-flaminglow-100)',
      TOKEN_COLOR_PINK_FLAMINGLOW_200: 'var(--color-pink-flaminglow-200)',
      TOKEN_COLOR_PINK_FLAMINGLOW_300: 'var(--color-pink-flaminglow-300)',
      TOKEN_COLOR_PINK_FLAMINGLOW_400: 'var(--color-pink-flaminglow-400)',
      TOKEN_COLOR_PINK_FLAMINGLOW_450: 'var(--color-pink-flaminglow-450)',
      TOKEN_COLOR_PINK_FLAMINGLOW_500: 'var(--color-pink-flaminglow-500)',
      TOKEN_COLOR_PINK_FLAMINGLOW_600: 'var(--color-pink-flaminglow-600)',
      TOKEN_COLOR_PINK_FLAMINGLOW_700: 'var(--color-pink-flaminglow-700)',
      TOKEN_COLOR_PINK_FLAMINGLOW_800: 'var(--color-pink-flaminglow-800)',
      TOKEN_COLOR_PINK_FLAMINGLOW_900: 'var(--color-pink-flaminglow-900)',
      TOKEN_COLOR_BLUE_PERIWINKLE_0: 'var(--color-blue-periwinkle-0)',
      TOKEN_COLOR_BLUE_PERIWINKLE_50: 'var(--color-blue-periwinkle-50)',
      TOKEN_COLOR_BLUE_PERIWINKLE_100: 'var(--color-blue-periwinkle-100)',
      TOKEN_COLOR_BLUE_PERIWINKLE_200: 'var(--color-blue-periwinkle-200)',
      TOKEN_COLOR_BLUE_PERIWINKLE_300: 'var(--color-blue-periwinkle-300)',
      TOKEN_COLOR_BLUE_PERIWINKLE_400: 'var(--color-blue-periwinkle-400)',
      TOKEN_COLOR_BLUE_PERIWINKLE_450: 'var(--color-blue-periwinkle-450)',
      TOKEN_COLOR_BLUE_PERIWINKLE_500: 'var(--color-blue-periwinkle-500)',
      TOKEN_COLOR_BLUE_PERIWINKLE_600: 'var(--color-blue-periwinkle-600)',
      TOKEN_COLOR_BLUE_PERIWINKLE_700: 'var(--color-blue-periwinkle-700)',
      TOKEN_COLOR_BLUE_PERIWINKLE_800: 'var(--color-blue-periwinkle-800)',
      TOKEN_COLOR_BLUE_PERIWINKLE_900: 'var(--color-blue-periwinkle-900)',
      TOKEN_COLOR_TEAL_SPABATTICAL_0: 'var(--color-teal-spabattical-0)',
      TOKEN_COLOR_TEAL_SPABATTICAL_50: 'var(--color-teal-spabattical-50)',
      TOKEN_COLOR_TEAL_SPABATTICAL_100: 'var(--color-teal-spabattical-100)',
      TOKEN_COLOR_TEAL_SPABATTICAL_200: 'var(--color-teal-spabattical-200)',
      TOKEN_COLOR_TEAL_SPABATTICAL_300: 'var(--color-teal-spabattical-300)',
      TOKEN_COLOR_TEAL_SPABATTICAL_400: 'var(--color-teal-spabattical-400)',
      TOKEN_COLOR_TEAL_SPABATTICAL_450: 'var(--color-teal-spabattical-450)',
      TOKEN_COLOR_TEAL_SPABATTICAL_500: 'var(--color-teal-spabattical-500)',
      TOKEN_COLOR_TEAL_SPABATTICAL_600: 'var(--color-teal-spabattical-600)',
      TOKEN_COLOR_TEAL_SPABATTICAL_700: 'var(--color-teal-spabattical-700)',
      TOKEN_COLOR_TEAL_SPABATTICAL_800: 'var(--color-teal-spabattical-800)',
      TOKEN_COLOR_TEAL_SPABATTICAL_900: 'var(--color-teal-spabattical-900)',
      TOKEN_COLOR_GREEN_MATCHACADO_0: 'var(--color-green-matchacado-0)',
      TOKEN_COLOR_GREEN_MATCHACADO_50: 'var(--color-green-matchacado-50)',
      TOKEN_COLOR_GREEN_MATCHACADO_100: 'var(--color-green-matchacado-100)',
      TOKEN_COLOR_GREEN_MATCHACADO_200: 'var(--color-green-matchacado-200)',
      TOKEN_COLOR_GREEN_MATCHACADO_300: 'var(--color-green-matchacado-300)',
      TOKEN_COLOR_GREEN_MATCHACADO_400: 'var(--color-green-matchacado-400)',
      TOKEN_COLOR_GREEN_MATCHACADO_450: 'var(--color-green-matchacado-450)',
      TOKEN_COLOR_GREEN_MATCHACADO_500: 'var(--color-green-matchacado-500)',
      TOKEN_COLOR_GREEN_MATCHACADO_600: 'var(--color-green-matchacado-600)',
      TOKEN_COLOR_GREEN_MATCHACADO_700: 'var(--color-green-matchacado-700)',
      TOKEN_COLOR_GREEN_MATCHACADO_800: 'var(--color-green-matchacado-800)',
      TOKEN_COLOR_GREEN_MATCHACADO_900: 'var(--color-green-matchacado-900)',
      TOKEN_COLOR_PURPLE_MYSTICOOL_0: 'var(--color-purple-mysticool-0)',
      TOKEN_COLOR_PURPLE_MYSTICOOL_50: 'var(--color-purple-mysticool-50)',
      TOKEN_COLOR_PURPLE_MYSTICOOL_100: 'var(--color-purple-mysticool-100)',
      TOKEN_COLOR_PURPLE_MYSTICOOL_200: 'var(--color-purple-mysticool-200)',
      TOKEN_COLOR_PURPLE_MYSTICOOL_300: 'var(--color-purple-mysticool-300)',
      TOKEN_COLOR_PURPLE_MYSTICOOL_400: 'var(--color-purple-mysticool-400)',
      TOKEN_COLOR_PURPLE_MYSTICOOL_450: 'var(--color-purple-mysticool-450)',
      TOKEN_COLOR_PURPLE_MYSTICOOL_500: 'var(--color-purple-mysticool-500)',
      TOKEN_COLOR_PURPLE_MYSTICOOL_600: 'var(--color-purple-mysticool-600)',
      TOKEN_COLOR_PURPLE_MYSTICOOL_700: 'var(--color-purple-mysticool-700)',
      TOKEN_COLOR_PURPLE_MYSTICOOL_800: 'var(--color-purple-mysticool-800)',
      TOKEN_COLOR_PURPLE_MYSTICOOL_900: 'var(--color-purple-mysticool-900)',
      TOKEN_COLOR_ORANGE_TIGERFLAME_0: 'var(--color-orange-tigerflame-0)',
      TOKEN_COLOR_ORANGE_TIGERFLAME_50: 'var(--color-orange-tigerflame-50)',
      TOKEN_COLOR_ORANGE_TIGERFLAME_100: 'var(--color-orange-tigerflame-100)',
      TOKEN_COLOR_ORANGE_TIGERFLAME_200: 'var(--color-orange-tigerflame-200)',
      TOKEN_COLOR_ORANGE_TIGERFLAME_300: 'var(--color-orange-tigerflame-300)',
      TOKEN_COLOR_ORANGE_TIGERFLAME_400: 'var(--color-orange-tigerflame-400)',
      TOKEN_COLOR_ORANGE_TIGERFLAME_450: 'var(--color-orange-tigerflame-450)',
      TOKEN_COLOR_ORANGE_TIGERFLAME_500: 'var(--color-orange-tigerflame-500)',
      TOKEN_COLOR_ORANGE_TIGERFLAME_600: 'var(--color-orange-tigerflame-600)',
      TOKEN_COLOR_ORANGE_TIGERFLAME_700: 'var(--color-orange-tigerflame-700)',
      TOKEN_COLOR_ORANGE_TIGERFLAME_800: 'var(--color-orange-tigerflame-800)',
      TOKEN_COLOR_ORANGE_TIGERFLAME_900: 'var(--color-orange-tigerflame-900)',
      TOKEN_COLOR_YELLOW_CARAMELLOW_0: 'var(--color-yellow-caramellow-0)',
      TOKEN_COLOR_YELLOW_CARAMELLOW_50: 'var(--color-yellow-caramellow-50)',
      TOKEN_COLOR_YELLOW_CARAMELLOW_100: 'var(--color-yellow-caramellow-100)',
      TOKEN_COLOR_YELLOW_CARAMELLOW_200: 'var(--color-yellow-caramellow-200)',
      TOKEN_COLOR_YELLOW_CARAMELLOW_300: 'var(--color-yellow-caramellow-300)',
      TOKEN_COLOR_YELLOW_CARAMELLOW_400: 'var(--color-yellow-caramellow-400)',
      TOKEN_COLOR_YELLOW_CARAMELLOW_450: 'var(--color-yellow-caramellow-450)',
      TOKEN_COLOR_YELLOW_CARAMELLOW_500: 'var(--color-yellow-caramellow-500)',
      TOKEN_COLOR_YELLOW_CARAMELLOW_600: 'var(--color-yellow-caramellow-600)',
      TOKEN_COLOR_YELLOW_CARAMELLOW_700: 'var(--color-yellow-caramellow-700)',
      TOKEN_COLOR_YELLOW_CARAMELLOW_800: 'var(--color-yellow-caramellow-800)',
      TOKEN_COLOR_YELLOW_CARAMELLOW_900: 'var(--color-yellow-caramellow-900)',
      TOKEN_COLOR_WHITE_MOCHIMALIST_0: 'var(--color-white-mochimalist-0)',
      TOKEN_COLOR_GRAY_ROBOFLOW_50: 'var(--color-gray-roboflow-50)',
      TOKEN_COLOR_GRAY_ROBOFLOW_100: 'var(--color-gray-roboflow-100)',
      TOKEN_COLOR_GRAY_ROBOFLOW_200: 'var(--color-gray-roboflow-200)',
      TOKEN_COLOR_GRAY_ROBOFLOW_300: 'var(--color-gray-roboflow-300)',
      TOKEN_COLOR_GRAY_ROBOFLOW_400: 'var(--color-gray-roboflow-400)',
      TOKEN_COLOR_GRAY_ROBOFLOW_500: 'var(--color-gray-roboflow-500)',
      TOKEN_COLOR_GRAY_ROBOFLOW_550: 'var(--color-gray-roboflow-550)',
      TOKEN_COLOR_GRAY_ROBOFLOW_600: 'var(--color-gray-roboflow-600)',
      TOKEN_COLOR_GRAY_ROBOFLOW_700: 'var(--color-gray-roboflow-700)',
      TOKEN_COLOR_GRAY_ROBOFLOW_800: 'var(--color-gray-roboflow-800)',
      TOKEN_COLOR_BLACK_COSMICORE_900: 'var(--color-black-cosmicore-900)',
      TOKEN_COLOR_TRANSPARENT: 'var(--color-transparent)',
      TOKEN_COLOR_TEXT_DEFAULT: 'var(--color-text-default)',
      TOKEN_COLOR_TEXT_SUBTLE: 'var(--color-text-subtle)',
      TOKEN_COLOR_TEXT_SUCCESS: 'var(--color-text-success)',
      TOKEN_COLOR_TEXT_DISABLED: 'var(--color-text-disabled)',
      TOKEN_COLOR_TEXT_ERROR: 'var(--color-text-error)',
      TOKEN_COLOR_TEXT_WARNING: 'var(--color-text-warning)',
      TOKEN_COLOR_TEXT_INVERSE: 'var(--color-text-inverse)',
      TOKEN_COLOR_TEXT_DARK: 'var(--color-text-dark)',
      TOKEN_COLOR_TEXT_LIGHT: 'var(--color-text-light)',
      TOKEN_COLOR_TEXT_SHOPPING: 'var(--color-text-shopping)',
      TOKEN_COLOR_TEXT_LINK: 'var(--color-text-link)',
      TOKEN_COLOR_TEXT_FORMFIELD_DEFAULT: 'var(--color-text-formfield-default)',
      TOKEN_COLOR_TEXT_FORMFIELD_DISABLED: 'var(--color-text-formfield-disabled)',
      TOKEN_COLOR_TEXT_FORMFIELD_PLACEHOLDER: 'var(--color-text-formfield-placeholder)',
      TOKEN_COLOR_ICON_DEFAULT: 'var(--color-icon-default)',
      TOKEN_COLOR_ICON_SUBTLE: 'var(--color-icon-subtle)',
      TOKEN_COLOR_ICON_SUBTLE_ACCENT: 'var(--color-icon-subtle-accent)',
      TOKEN_COLOR_ICON_SUCCESS: 'var(--color-icon-success)',
      TOKEN_COLOR_ICON_DISABLED: 'var(--color-icon-disabled)',
      TOKEN_COLOR_ICON_ERROR: 'var(--color-icon-error)',
      TOKEN_COLOR_ICON_WARNING: 'var(--color-icon-warning)',
      TOKEN_COLOR_ICON_INFO: 'var(--color-icon-info)',
      TOKEN_COLOR_ICON_RECOMMENDATION: 'var(--color-icon-recommendation)',
      TOKEN_COLOR_ICON_INVERSE: 'var(--color-icon-inverse)',
      TOKEN_COLOR_ICON_SHOPPING: 'var(--color-icon-shopping)',
      TOKEN_COLOR_ICON_BRAND_PRIMARY: 'var(--color-icon-brand-primary)',
      TOKEN_COLOR_ICON_LIGHT: 'var(--color-icon-light)',
      TOKEN_COLOR_ICON_DARK: 'var(--color-icon-dark)',
      TOKEN_COLOR_ICON_AVATAR_DEFAULT: 'var(--color-icon-avatar-default)',
      TOKEN_COLOR_BACKGROUND_DEFAULT: 'var(--color-background-default)',
      TOKEN_COLOR_BACKGROUND_INFO_BASE: 'var(--color-background-info-base)',
      TOKEN_COLOR_BACKGROUND_INFO_WEAK: 'var(--color-background-info-weak)',
      TOKEN_COLOR_BACKGROUND_INFO_STRONG: 'var(--color-background-info-strong)',
      TOKEN_COLOR_BACKGROUND_ERROR_BASE: 'var(--color-background-error-base)',
      TOKEN_COLOR_BACKGROUND_ERROR_WEAK: 'var(--color-background-error-weak)',
      TOKEN_COLOR_BACKGROUND_WARNING_BASE: 'var(--color-background-warning-base)',
      TOKEN_COLOR_BACKGROUND_WARNING_WEAK: 'var(--color-background-warning-weak)',
      TOKEN_COLOR_BACKGROUND_SUCCESS_BASE: 'var(--color-background-success-base)',
      TOKEN_COLOR_BACKGROUND_SUCCESS_WEAK: 'var(--color-background-success-weak)',
      TOKEN_COLOR_BACKGROUND_RECOMMENDATION_BASE: 'var(--color-background-recommendation-base)',
      TOKEN_COLOR_BACKGROUND_RECOMMENDATION_WEAK: 'var(--color-background-recommendation-weak)',
      TOKEN_COLOR_BACKGROUND_NEUTRAL: 'var(--color-background-neutral)',
      TOKEN_COLOR_BACKGROUND_SHOPPING: 'var(--color-background-shopping)',
      TOKEN_COLOR_BACKGROUND_PRIMARY_BASE: 'var(--color-background-primary-base)',
      TOKEN_COLOR_BACKGROUND_PRIMARY_STRONG: 'var(--color-background-primary-strong)',
      TOKEN_COLOR_BACKGROUND_PRIMARY_WEAK: 'var(--color-background-primary-weak)',
      TOKEN_COLOR_BACKGROUND_SECONDARY_BASE: 'var(--color-background-secondary-base)',
      TOKEN_COLOR_BACKGROUND_SECONDARY_STRONG: 'var(--color-background-secondary-strong)',
      TOKEN_COLOR_BACKGROUND_SECONDARY_WEAK: 'var(--color-background-secondary-weak)',
      TOKEN_COLOR_BACKGROUND_TERTIARY_BASE: 'var(--color-background-tertiary-base)',
      TOKEN_COLOR_BACKGROUND_TERTIARY_STRONG: 'var(--color-background-tertiary-strong)',
      TOKEN_COLOR_BACKGROUND_TERTIARY_WEAK: 'var(--color-background-tertiary-weak)',
      TOKEN_COLOR_BACKGROUND_SELECTED_BASE: 'var(--color-background-selected-base)',
      TOKEN_COLOR_BACKGROUND_SELECTED_STRONG: 'var(--color-background-selected-strong)',
      TOKEN_COLOR_BACKGROUND_SELECTED_WEAK: 'var(--color-background-selected-weak)',
      TOKEN_COLOR_BACKGROUND_INVERSE_BASE: 'var(--color-background-inverse-base)',
      TOKEN_COLOR_BACKGROUND_INVERSE_STRONG: 'var(--color-background-inverse-strong)',
      TOKEN_COLOR_BACKGROUND_BRAND: 'var(--color-background-brand)',
      TOKEN_COLOR_BACKGROUND_EDUCATION: 'var(--color-background-education)',
      TOKEN_COLOR_BACKGROUND_WASH_DARK: 'var(--color-background-wash-dark)',
      TOKEN_COLOR_BACKGROUND_WASH_LIGHT: 'var(--color-background-wash-light)',
      TOKEN_COLOR_BACKGROUND_DARK: 'var(--color-background-dark)',
      TOKEN_COLOR_BACKGROUND_LIGHT: 'var(--color-background-light)',
      TOKEN_COLOR_BACKGROUND_ELEVATION_ACCENT: 'var(--color-background-elevation-accent)',
      TOKEN_COLOR_BACKGROUND_ELEVATION_FLOATING: 'var(--color-background-elevation-floating)',
      TOKEN_COLOR_BACKGROUND_ELEVATION_RAISED: 'var(--color-background-elevation-raised)',
      TOKEN_COLOR_BACKGROUND_AVATAR_PLACEHOLDER: 'var(--color-background-avatar-placeholder)',
      TOKEN_COLOR_BACKGROUND_AVATAR_WASH: 'var(--color-background-avatar-wash)',
      TOKEN_COLOR_BACKGROUND_BADGE_NEUTRAL_DEFAULT: 'var(--color-background-badge-neutral-default)',
      TOKEN_COLOR_BACKGROUND_BADGE_NEUTRAL_HOVER: 'var(--color-background-badge-neutral-hover)',
      TOKEN_COLOR_BACKGROUND_BADGE_INFO_DEFAULT: 'var(--color-background-badge-info-default)',
      TOKEN_COLOR_BACKGROUND_BADGE_INFO_HOVER: 'var(--color-background-badge-info-hover)',
      TOKEN_COLOR_BACKGROUND_BADGE_ERROR_DEFAULT: 'var(--color-background-badge-error-default)',
      TOKEN_COLOR_BACKGROUND_BADGE_ERROR_HOVER: 'var(--color-background-badge-error-hover)',
      TOKEN_COLOR_BACKGROUND_BADGE_WARNING_DEFAULT: 'var(--color-background-badge-warning-default)',
      TOKEN_COLOR_BACKGROUND_BADGE_WARNING_HOVER: 'var(--color-background-badge-warning-hover)',
      TOKEN_COLOR_BACKGROUND_BADGE_SUCCESS_DEFAULT: 'var(--color-background-badge-success-default)',
      TOKEN_COLOR_BACKGROUND_BADGE_SUCCESS_HOVER: 'var(--color-background-badge-success-hover)',
      TOKEN_COLOR_BACKGROUND_BADGE_RECOMMENDATION_DEFAULT: 'var(--color-background-badge-recommendation-default)',
      TOKEN_COLOR_BACKGROUND_BADGE_RECOMMENDATION_HOVER: 'var(--color-background-badge-recommendation-hover)',
      TOKEN_COLOR_BACKGROUND_BADGE_LIGHTWASH_DEFAULT: 'var(--color-background-badge-lightwash-default)',
      TOKEN_COLOR_BACKGROUND_BADGE_LIGHTWASH_HOVER: 'var(--color-background-badge-lightwash-hover)',
      TOKEN_COLOR_BACKGROUND_BADGE_DARKWASH_DEFAULT: 'var(--color-background-badge-darkwash-default)',
      TOKEN_COLOR_BACKGROUND_BADGE_DARKWASH_HOVER: 'var(--color-background-badge-darkwash-hover)',
      TOKEN_COLOR_BACKGROUND_BOX_DEFAULT: 'var(--color-background-box-default)',
      TOKEN_COLOR_BACKGROUND_BOX_INFO_BASE: 'var(--color-background-box-info-base)',
      TOKEN_COLOR_BACKGROUND_BOX_INFO_WEAK: 'var(--color-background-box-info-weak)',
      TOKEN_COLOR_BACKGROUND_BOX_ERROR_BASE: 'var(--color-background-box-error-base)',
      TOKEN_COLOR_BACKGROUND_BOX_ERROR_WEAK: 'var(--color-background-box-error-weak)',
      TOKEN_COLOR_BACKGROUND_BOX_WARNING_BASE: 'var(--color-background-box-warning-base)',
      TOKEN_COLOR_BACKGROUND_BOX_WARNING_WEAK: 'var(--color-background-box-warning-weak)',
      TOKEN_COLOR_BACKGROUND_BOX_SUCCESS_BASE: 'var(--color-background-box-success-base)',
      TOKEN_COLOR_BACKGROUND_BOX_SUCCESS_WEAK: 'var(--color-background-box-success-weak)',
      TOKEN_COLOR_BACKGROUND_BOX_RECOMMENDATION_BASE: 'var(--color-background-box-recommendation-base)',
      TOKEN_COLOR_BACKGROUND_BOX_RECOMMENDATION_WEAK: 'var(--color-background-box-recommendation-weak)',
      TOKEN_COLOR_BACKGROUND_BOX_SHOPPING: 'var(--color-background-box-shopping)',
      TOKEN_COLOR_BACKGROUND_BOX_PRIMARY: 'var(--color-background-box-primary)',
      TOKEN_COLOR_BACKGROUND_BOX_SECONDARY: 'var(--color-background-box-secondary)',
      TOKEN_COLOR_BACKGROUND_BOX_TERTIARY: 'var(--color-background-box-tertiary)',
      TOKEN_COLOR_BACKGROUND_BOX_SELECTED: 'var(--color-background-box-selected)',
      TOKEN_COLOR_BACKGROUND_BOX_INVERSE: 'var(--color-background-box-inverse)',
      TOKEN_COLOR_BACKGROUND_BOX_BRAND: 'var(--color-background-box-brand)',
      TOKEN_COLOR_BACKGROUND_BOX_EDUCATION: 'var(--color-background-box-education)',
      TOKEN_COLOR_BACKGROUND_BOX_ELEVATION_ACCENT: 'var(--color-background-box-elevation-accent)',
      TOKEN_COLOR_BACKGROUND_BOX_ELEVATION_FLOATING: 'var(--color-background-box-elevation-floating)',
      TOKEN_COLOR_BACKGROUND_BOX_ELEVATION_RAISED: 'var(--color-background-box-elevation-raised)',
      TOKEN_COLOR_BACKGROUND_BOX_LIGHTWASH: 'var(--color-background-box-lightwash)',
      TOKEN_COLOR_BACKGROUND_BOX_DARKWASH: 'var(--color-background-box-darkwash)',
      TOKEN_COLOR_BACKGROUND_BOX_TRANSPARENTDARKGRAY: 'var(--color-background-box-transparentdarkgray)',
      TOKEN_COLOR_BACKGROUND_BOX_DARK: 'var(--color-background-box-dark)',
      TOKEN_COLOR_BACKGROUND_BOX_LIGHT: 'var(--color-background-box-light)',
      TOKEN_COLOR_BACKGROUND_BOX_TRANSPARENT: 'var(--color-background-box-transparent)',
      TOKEN_COLOR_BACKGROUND_BUTTON_PRIMARY_DEFAULT: 'var(--color-background-button-primary-default)',
      TOKEN_COLOR_BACKGROUND_BUTTON_PRIMARY_HOVER: 'var(--color-background-button-primary-hover)',
      TOKEN_COLOR_BACKGROUND_BUTTON_PRIMARY_ACTIVE: 'var(--color-background-button-primary-active)',
      TOKEN_COLOR_BACKGROUND_BUTTON_PRIMARY_DISABLED: 'var(--color-background-button-primary-disabled)',
      TOKEN_COLOR_BACKGROUND_BUTTON_SECONDARY_DEFAULT: 'var(--color-background-button-secondary-default)',
      TOKEN_COLOR_BACKGROUND_BUTTON_SECONDARY_HOVER: 'var(--color-background-button-secondary-hover)',
      TOKEN_COLOR_BACKGROUND_BUTTON_SECONDARY_ACTIVE: 'var(--color-background-button-secondary-active)',
      TOKEN_COLOR_BACKGROUND_BUTTON_SECONDARY_DISABLED: 'var(--color-background-button-secondary-disabled)',
      TOKEN_COLOR_BACKGROUND_BUTTON_TERTIARY_DEFAULT: 'var(--color-background-button-tertiary-default)',
      TOKEN_COLOR_BACKGROUND_BUTTON_TERTIARY_HOVER: 'var(--color-background-button-tertiary-hover)',
      TOKEN_COLOR_BACKGROUND_BUTTON_TERTIARY_ACTIVE: 'var(--color-background-button-tertiary-active)',
      TOKEN_COLOR_BACKGROUND_BUTTON_TERTIARY_DISABLED: 'var(--color-background-button-tertiary-disabled)',
      TOKEN_COLOR_BACKGROUND_BUTTON_ELEVATION_DEFAULT: 'var(--color-background-button-elevation-default)',
      TOKEN_COLOR_BACKGROUND_BUTTON_ELEVATION_HOVER: 'var(--color-background-button-elevation-hover)',
      TOKEN_COLOR_BACKGROUND_BUTTON_ELEVATION_ACTIVE: 'var(--color-background-button-elevation-active)',
      TOKEN_COLOR_BACKGROUND_BUTTON_ELEVATION_DISABLED: 'var(--color-background-button-elevation-disabled)',
      TOKEN_COLOR_BACKGROUND_BUTTON_SHOPPING_DEFAULT: 'var(--color-background-button-shopping-default)',
      TOKEN_COLOR_BACKGROUND_BUTTON_SHOPPING_HOVER: 'var(--color-background-button-shopping-hover)',
      TOKEN_COLOR_BACKGROUND_BUTTON_SHOPPING_ACTIVE: 'var(--color-background-button-shopping-active)',
      TOKEN_COLOR_BACKGROUND_BUTTON_WHITE_DEFAULT: 'var(--color-background-button-white-default)',
      TOKEN_COLOR_BACKGROUND_BUTTON_WHITE_HOVER: 'var(--color-background-button-white-hover)',
      TOKEN_COLOR_BACKGROUND_BUTTON_WHITE_ACTIVE: 'var(--color-background-button-white-active)',
      TOKEN_COLOR_BACKGROUND_BUTTON_WHITE_DISABLED: 'var(--color-background-button-white-disabled)',
      TOKEN_COLOR_BACKGROUND_BUTTON_DARK_DEFAULT: 'var(--color-background-button-dark-default)',
      TOKEN_COLOR_BACKGROUND_BUTTON_DARK_HOVER: 'var(--color-background-button-dark-hover)',
      TOKEN_COLOR_BACKGROUND_BUTTON_DARK_ACTIVE: 'var(--color-background-button-dark-active)',
      TOKEN_COLOR_BACKGROUND_BUTTON_LIGHT_DEFAULT: 'var(--color-background-button-light-default)',
      TOKEN_COLOR_BACKGROUND_BUTTON_LIGHT_HOVER: 'var(--color-background-button-light-hover)',
      TOKEN_COLOR_BACKGROUND_BUTTON_LIGHT_ACTIVE: 'var(--color-background-button-light-active)',
      TOKEN_COLOR_BACKGROUND_BUTTON_GRAY_DEFAULT: 'var(--color-background-button-gray-default)',
      TOKEN_COLOR_BACKGROUND_BUTTON_GRAY_HOVER: 'var(--color-background-button-gray-hover)',
      TOKEN_COLOR_BACKGROUND_BUTTON_GRAY_ACTIVE: 'var(--color-background-button-gray-active)',
      TOKEN_COLOR_BACKGROUND_BUTTON_GRAY_DISABLED: 'var(--color-background-button-gray-disabled)',
      TOKEN_COLOR_BACKGROUND_BUTTON_SEMITRANSPARENTDEFAULT_DEFAULT: 'var(--color-background-button-semitransparentdefault-default)',
      TOKEN_COLOR_BACKGROUND_BUTTON_SEMITRANSPARENTDEFAULT_HOVER: 'var(--color-background-button-semitransparentdefault-hover)',
      TOKEN_COLOR_BACKGROUND_BUTTON_SEMITRANSPARENTDEFAULT_ACTIVE: 'var(--color-background-button-semitransparentdefault-active)',
      TOKEN_COLOR_BACKGROUND_BUTTON_SEMITRANSPARENTWHITE_DEFAULT: 'var(--color-background-button-semitransparentwhite-default)',
      TOKEN_COLOR_BACKGROUND_BUTTON_SEMITRANSPARENTWHITE_HOVER: 'var(--color-background-button-semitransparentwhite-hover)',
      TOKEN_COLOR_BACKGROUND_BUTTON_SEMITRANSPARENTWHITE_ACTIVE: 'var(--color-background-button-semitransparentwhite-active)',
      TOKEN_COLOR_BACKGROUND_BUTTON_SEMITRANSPARENTWHITE_DISABLED: 'var(--color-background-button-semitransparentwhite-disabled)',
      TOKEN_COLOR_BACKGROUND_BUTTON_SEMITRANSPARENTDARK_DEFAULT: 'var(--color-background-button-semitransparentdark-default)',
      TOKEN_COLOR_BACKGROUND_BUTTON_SEMITRANSPARENTDARK_HOVER: 'var(--color-background-button-semitransparentdark-hover)',
      TOKEN_COLOR_BACKGROUND_BUTTON_SEMITRANSPARENTDARK_ACTIVE: 'var(--color-background-button-semitransparentdark-active)',
      TOKEN_COLOR_BACKGROUND_BUTTON_SEMITRANSPARENTDARK_DISABLED: 'var(--color-background-button-semitransparentdark-disabled)',
      TOKEN_COLOR_BACKGROUND_BUTTON_TRANSPARENTDARKBACKGROUND_DEFAULT: 'var(--color-background-button-transparentdarkbackground-default)',
      TOKEN_COLOR_BACKGROUND_BUTTON_TRANSPARENTDARKBACKGROUND_HOVER: 'var(--color-background-button-transparentdarkbackground-hover)',
      TOKEN_COLOR_BACKGROUND_BUTTON_TRANSPARENTDARKBACKGROUND_ACTIVE: 'var(--color-background-button-transparentdarkbackground-active)',
      TOKEN_COLOR_BACKGROUND_BUTTON_TRANSPARENTDARKBACKGROUND_DISABLED: 'var(--color-background-button-transparentdarkbackground-disabled)',
      TOKEN_COLOR_BACKGROUND_BUTTON_DISABLED_DEFAULT: 'var(--color-background-button-disabled-default)',
      TOKEN_COLOR_BACKGROUND_BUTTON_SELECTED_DEFAULT: 'var(--color-background-button-selected-default)',
      TOKEN_COLOR_BACKGROUND_BUTTON_SELECTED_DISABLED: 'var(--color-background-button-selected-disabled)',
      TOKEN_COLOR_BACKGROUND_CHARTGRAPH_NEUTRAL: 'var(--color-background-chartgraph-neutral)',
      TOKEN_COLOR_BACKGROUND_COMBOBOX_ITEM_DEFAULT: 'var(--color-background-combobox-item-default)',
      TOKEN_COLOR_BACKGROUND_COMBOBOX_ITEM_HOVER: 'var(--color-background-combobox-item-hover)',
      TOKEN_COLOR_BACKGROUND_CHECKBOX_DISABLED: 'var(--color-background-checkbox-disabled)',
      TOKEN_COLOR_BACKGROUND_CHECKBOX_CHECKED_DEFAULT: 'var(--color-background-checkbox-checked-default)',
      TOKEN_COLOR_BACKGROUND_CHECKBOX_CHECKED_ERROR: 'var(--color-background-checkbox-checked-error)',
      TOKEN_COLOR_BACKGROUND_CHECKBOX_UNCHECKED_DEFAULT: 'var(--color-background-checkbox-unchecked-default)',
      TOKEN_COLOR_BACKGROUND_CHECKBOX_UNCHECKED_ERROR: 'var(--color-background-checkbox-unchecked-error)',
      TOKEN_COLOR_BACKGROUND_DATEPICKER_CONTAINER: 'var(--color-background-datepicker-container)',
      TOKEN_COLOR_BACKGROUND_DATEPICKER_RANGE_DEFAULT: 'var(--color-background-datepicker-range-default)',
      TOKEN_COLOR_BACKGROUND_DATEPICKER_RANGE_HOVER: 'var(--color-background-datepicker-range-hover)',
      TOKEN_COLOR_BACKGROUND_DATEPICKER_RANGE_ACTIVE: 'var(--color-background-datepicker-range-active)',
      TOKEN_COLOR_BACKGROUND_DATEPICKER_BUTTON_UNSELECTED_DEFAULT: 'var(--color-background-datepicker-button-unselected-default)',
      TOKEN_COLOR_BACKGROUND_DATEPICKER_BUTTON_UNSELECTED_HOVER: 'var(--color-background-datepicker-button-unselected-hover)',
      TOKEN_COLOR_BACKGROUND_DATEPICKER_BUTTON_UNSELECTED_ACTIVE: 'var(--color-background-datepicker-button-unselected-active)',
      TOKEN_COLOR_BACKGROUND_DATEPICKER_BUTTON_SELECTED_DEFAULT: 'var(--color-background-datepicker-button-selected-default)',
      TOKEN_COLOR_BACKGROUND_DATEPICKER_BUTTON_SELECTED_HOVER: 'var(--color-background-datepicker-button-selected-hover)',
      TOKEN_COLOR_BACKGROUND_DATEPICKER_BUTTON_SELECTED_ACTIVE: 'var(--color-background-datepicker-button-selected-active)',
      TOKEN_COLOR_BACKGROUND_FORMFIELD_PRIMARY: 'var(--color-background-formfield-primary)',
      TOKEN_COLOR_BACKGROUND_FORMFIELD_DISABLED: 'var(--color-background-formfield-disabled)',
      TOKEN_COLOR_BACKGROUND_FORMFIELD_SELECTED: 'var(--color-background-formfield-selected)',
      TOKEN_COLOR_BACKGROUND_ICONBUTTON_SEMITRANSPARENTDARK_DEFAULT: 'var(--color-background-iconbutton-semitransparentdark-default)',
      TOKEN_COLOR_BACKGROUND_ICONBUTTON_SEMITRANSPARENTDARK_HOVER: 'var(--color-background-iconbutton-semitransparentdark-hover)',
      TOKEN_COLOR_BACKGROUND_ICONBUTTON_SEMITRANSPARENTDARK_ACTIVE: 'var(--color-background-iconbutton-semitransparentdark-active)',
      TOKEN_COLOR_BACKGROUND_ICONBUTTON_SEMITRANSPARENTDARK_DISABLED_DEFAULT: 'var(--color-background-iconbutton-semitransparentdark-disabled-default)',
      TOKEN_COLOR_BACKGROUND_ICONBUTTON_SEMITRANSPARENTDARK_DISABLED_SELECTED: 'var(--color-background-iconbutton-semitransparentdark-disabled-selected)',
      TOKEN_COLOR_BACKGROUND_INDICATOR: 'var(--color-background-indicator)',
      TOKEN_COLOR_BACKGROUND_MASK_WASH: 'var(--color-background-mask-wash)',
      TOKEN_COLOR_BACKGROUND_OVERLAY: 'var(--color-background-overlay)',
      TOKEN_COLOR_BACKGROUND_POPOVER_PRIMARY: 'var(--color-background-popover-primary)',
      TOKEN_COLOR_BACKGROUND_POPOVER_SECONDARY: 'var(--color-background-popover-secondary)',
      TOKEN_COLOR_BACKGROUND_POPOVER_EDUCATION: 'var(--color-background-popover-education)',
      TOKEN_COLOR_BACKGROUND_TABS_DEFAULT_BASE: 'var(--color-background-tabs-default-base)',
      TOKEN_COLOR_BACKGROUND_TABS_DEFAULT_HOVER: 'var(--color-background-tabs-default-hover)',
      TOKEN_COLOR_BACKGROUND_TABS_DEFAULT_ACTIVE: 'var(--color-background-tabs-default-active)',
      TOKEN_COLOR_BACKGROUND_TABS_TRANSPARENT_BASE: 'var(--color-background-tabs-transparent-base)',
      TOKEN_COLOR_BACKGROUND_TABS_TRANSPARENT_HOVER: 'var(--color-background-tabs-transparent-hover)',
      TOKEN_COLOR_BACKGROUND_TABS_TRANSPARENT_ACTIVE: 'var(--color-background-tabs-transparent-active)',
      TOKEN_COLOR_BACKGROUND_TAG_PRIMARY_DEFAULT: 'var(--color-background-tag-primary-default)',
      TOKEN_COLOR_BACKGROUND_TAG_PRIMARY_HOVER: 'var(--color-background-tag-primary-hover)',
      TOKEN_COLOR_BACKGROUND_TAG_PRIMARY_ACTIVE: 'var(--color-background-tag-primary-active)',
      TOKEN_COLOR_BACKGROUND_TAG_ERROR_DEFAULT: 'var(--color-background-tag-error-default)',
      TOKEN_COLOR_BACKGROUND_TAG_ERROR_HOVER: 'var(--color-background-tag-error-hover)',
      TOKEN_COLOR_BACKGROUND_TAG_ERROR_ACTIVE: 'var(--color-background-tag-error-active)',
      TOKEN_COLOR_BACKGROUND_TAG_WARNING_DEFAULT: 'var(--color-background-tag-warning-default)',
      TOKEN_COLOR_BACKGROUND_TAG_WARNING_HOVER: 'var(--color-background-tag-warning-hover)',
      TOKEN_COLOR_BACKGROUND_TAG_WARNING_ACTIVE: 'var(--color-background-tag-warning-active)',
      TOKEN_COLOR_BACKGROUND_SEARCHGUIDE_DEFAULT_10: 'var(--color-background-searchguide-default-10)',
      TOKEN_COLOR_BACKGROUND_SEARCHGUIDE_DEFAULT_11: 'var(--color-background-searchguide-default-11)',
      TOKEN_COLOR_BACKGROUND_SEARCHGUIDE_DEFAULT_01: 'var(--color-background-searchguide-default-01)',
      TOKEN_COLOR_BACKGROUND_SEARCHGUIDE_DEFAULT_02: 'var(--color-background-searchguide-default-02)',
      TOKEN_COLOR_BACKGROUND_SEARCHGUIDE_DEFAULT_03: 'var(--color-background-searchguide-default-03)',
      TOKEN_COLOR_BACKGROUND_SEARCHGUIDE_DEFAULT_04: 'var(--color-background-searchguide-default-04)',
      TOKEN_COLOR_BACKGROUND_SEARCHGUIDE_DEFAULT_05: 'var(--color-background-searchguide-default-05)',
      TOKEN_COLOR_BACKGROUND_SEARCHGUIDE_DEFAULT_06: 'var(--color-background-searchguide-default-06)',
      TOKEN_COLOR_BACKGROUND_SEARCHGUIDE_DEFAULT_07: 'var(--color-background-searchguide-default-07)',
      TOKEN_COLOR_BACKGROUND_SEARCHGUIDE_DEFAULT_08: 'var(--color-background-searchguide-default-08)',
      TOKEN_COLOR_BACKGROUND_SEARCHGUIDE_DEFAULT_09: 'var(--color-background-searchguide-default-09)',
      TOKEN_COLOR_BACKGROUND_SEARCHGUIDE_HOVER_10: 'var(--color-background-searchguide-hover-10)',
      TOKEN_COLOR_BACKGROUND_SEARCHGUIDE_HOVER_11: 'var(--color-background-searchguide-hover-11)',
      TOKEN_COLOR_BACKGROUND_SEARCHGUIDE_HOVER_01: 'var(--color-background-searchguide-hover-01)',
      TOKEN_COLOR_BACKGROUND_SEARCHGUIDE_HOVER_02: 'var(--color-background-searchguide-hover-02)',
      TOKEN_COLOR_BACKGROUND_SEARCHGUIDE_HOVER_03: 'var(--color-background-searchguide-hover-03)',
      TOKEN_COLOR_BACKGROUND_SEARCHGUIDE_HOVER_04: 'var(--color-background-searchguide-hover-04)',
      TOKEN_COLOR_BACKGROUND_SEARCHGUIDE_HOVER_05: 'var(--color-background-searchguide-hover-05)',
      TOKEN_COLOR_BACKGROUND_SEARCHGUIDE_HOVER_06: 'var(--color-background-searchguide-hover-06)',
      TOKEN_COLOR_BACKGROUND_SEARCHGUIDE_HOVER_07: 'var(--color-background-searchguide-hover-07)',
      TOKEN_COLOR_BACKGROUND_SEARCHGUIDE_HOVER_08: 'var(--color-background-searchguide-hover-08)',
      TOKEN_COLOR_BACKGROUND_SEARCHGUIDE_HOVER_09: 'var(--color-background-searchguide-hover-09)',
      TOKEN_COLOR_BACKGROUND_SEARCHGUIDE_ACTIVE_10: 'var(--color-background-searchguide-active-10)',
      TOKEN_COLOR_BACKGROUND_SEARCHGUIDE_ACTIVE_11: 'var(--color-background-searchguide-active-11)',
      TOKEN_COLOR_BACKGROUND_SEARCHGUIDE_ACTIVE_01: 'var(--color-background-searchguide-active-01)',
      TOKEN_COLOR_BACKGROUND_SEARCHGUIDE_ACTIVE_02: 'var(--color-background-searchguide-active-02)',
      TOKEN_COLOR_BACKGROUND_SEARCHGUIDE_ACTIVE_03: 'var(--color-background-searchguide-active-03)',
      TOKEN_COLOR_BACKGROUND_SEARCHGUIDE_ACTIVE_04: 'var(--color-background-searchguide-active-04)',
      TOKEN_COLOR_BACKGROUND_SEARCHGUIDE_ACTIVE_05: 'var(--color-background-searchguide-active-05)',
      TOKEN_COLOR_BACKGROUND_SEARCHGUIDE_ACTIVE_06: 'var(--color-background-searchguide-active-06)',
      TOKEN_COLOR_BACKGROUND_SEARCHGUIDE_ACTIVE_07: 'var(--color-background-searchguide-active-07)',
      TOKEN_COLOR_BACKGROUND_SEARCHGUIDE_ACTIVE_08: 'var(--color-background-searchguide-active-08)',
      TOKEN_COLOR_BACKGROUND_SEARCHGUIDE_ACTIVE_09: 'var(--color-background-searchguide-active-09)',
      TOKEN_COLOR_BACKGROUND_SEGMENTEDCONTROL_CONTAINER: 'var(--color-background-segmentedcontrol-container)',
      TOKEN_COLOR_BACKGROUND_SEGMENTEDCONTROL_TAB_SELECTED: 'var(--color-background-segmentedcontrol-tab-selected)',
      TOKEN_COLOR_BACKGROUND_SWITCH_DEFAULT_SELECTED: 'var(--color-background-switch-default-selected)',
      TOKEN_COLOR_BACKGROUND_SWITCH_DEFAULT_UNSELECTED: 'var(--color-background-switch-default-unselected)',
      TOKEN_COLOR_BACKGROUND_SWITCH_DISABLED_SELECTED: 'var(--color-background-switch-disabled-selected)',
      TOKEN_COLOR_BACKGROUND_SWITCH_DISABLED_UNSELECTED: 'var(--color-background-switch-disabled-unselected)',
      TOKEN_COLOR_BACKGROUND_SWITCH_HOVER_SELECTED: 'var(--color-background-switch-hover-selected)',
      TOKEN_COLOR_BACKGROUND_SWITCH_HOVER_UNSELECTED: 'var(--color-background-switch-hover-unselected)',
      TOKEN_COLOR_BACKGROUND_SWITCH_PRESSED_SELECTED: 'var(--color-background-switch-pressed-selected)',
      TOKEN_COLOR_BACKGROUND_SWITCH_PRESSED_UNSELECTED: 'var(--color-background-switch-pressed-unselected)',
      TOKEN_COLOR_BACKGROUND_TABLE_FOOTER: 'var(--color-background-table-footer)',
      TOKEN_COLOR_BACKGROUND_TABLE_ROW_HOVER: 'var(--color-background-table-row-hover)',
      TOKEN_COLOR_BACKGROUND_TABLE_ROW_SELECTED: 'var(--color-background-table-row-selected)',
      TOKEN_COLOR_BACKGROUND_TAGDATA_PRIMARY: 'var(--color-background-tagdata-primary)',
      TOKEN_COLOR_BACKGROUND_TAGDATA_SECONDARY: 'var(--color-background-tagdata-secondary)',
      TOKEN_COLOR_BACKGROUND_TAGDATA_DISABLED: 'var(--color-background-tagdata-disabled)',
      TOKEN_COLOR_BACKGROUND_TABLEOFCONTENTS_ITEM_DEFAULT: 'var(--color-background-tableofcontents-item-default)',
      TOKEN_COLOR_BACKGROUND_TABLEOFCONTENTS_ITEM_HOVER: 'var(--color-background-tableofcontents-item-hover)',
      TOKEN_COLOR_BACKGROUND_TILEDATA_10: 'var(--color-background-tiledata-10)',
      TOKEN_COLOR_BACKGROUND_TILEDATA_11: 'var(--color-background-tiledata-11)',
      TOKEN_COLOR_BACKGROUND_TILEDATA_12: 'var(--color-background-tiledata-12)',
      TOKEN_COLOR_BACKGROUND_TILEDATA_01: 'var(--color-background-tiledata-01)',
      TOKEN_COLOR_BACKGROUND_TILEDATA_02: 'var(--color-background-tiledata-02)',
      TOKEN_COLOR_BACKGROUND_TILEDATA_03: 'var(--color-background-tiledata-03)',
      TOKEN_COLOR_BACKGROUND_TILEDATA_04: 'var(--color-background-tiledata-04)',
      TOKEN_COLOR_BACKGROUND_TILEDATA_05: 'var(--color-background-tiledata-05)',
      TOKEN_COLOR_BACKGROUND_TILEDATA_06: 'var(--color-background-tiledata-06)',
      TOKEN_COLOR_BACKGROUND_TILEDATA_07: 'var(--color-background-tiledata-07)',
      TOKEN_COLOR_BACKGROUND_TILEDATA_08: 'var(--color-background-tiledata-08)',
      TOKEN_COLOR_BACKGROUND_TILEDATA_09: 'var(--color-background-tiledata-09)',
      TOKEN_COLOR_BACKGROUND_TILEDATA_NEUTRAL: 'var(--color-background-tiledata-neutral)',
      TOKEN_COLOR_BACKGROUND_TILEDATA_HOVER: 'var(--color-background-tiledata-hover)',
      TOKEN_COLOR_BACKGROUND_TILEDATA_DISABLED: 'var(--color-background-tiledata-disabled)',
      TOKEN_COLOR_BACKGROUND_VIDEO_CONTAINER_PRIMARY: 'var(--color-background-video-container-primary)',
      TOKEN_COLOR_BACKGROUND_VIDEO_CONTAINER_SECONDARY: 'var(--color-background-video-container-secondary)',
      TOKEN_COLOR_BORDER_CONTAINER: 'var(--color-border-container)',
      TOKEN_COLOR_BORDER_DEFAULT: 'var(--color-border-default)',
      TOKEN_COLOR_BORDER_ERROR: 'var(--color-border-error)',
      TOKEN_COLOR_BORDER_FOCUS: 'var(--color-border-focus)',
      TOKEN_COLOR_BORDER_AVATAR: 'var(--color-border-avatar)',
      TOKEN_COLOR_BORDER_BADGE_DEFAULT: 'var(--color-border-badge-default)',
      TOKEN_COLOR_BORDER_BADGE_LIGHT: 'var(--color-border-badge-light)',
      TOKEN_COLOR_BORDER_BADGE_DARK: 'var(--color-border-badge-dark)',
      TOKEN_COLOR_BORDER_BUTTON_HOVER: 'var(--color-border-button-hover)',
      TOKEN_COLOR_BORDER_BUTTON_PRESSED: 'var(--color-border-button-pressed)',
      TOKEN_COLOR_BORDER_CHECKBOX_CHECKED_DEFAULT: 'var(--color-border-checkbox-checked-default)',
      TOKEN_COLOR_BORDER_CHECKBOX_CHECKED_ERROR: 'var(--color-border-checkbox-checked-error)',
      TOKEN_COLOR_BORDER_CHECKBOX_DISABLED: 'var(--color-border-checkbox-disabled)',
      TOKEN_COLOR_BORDER_CHECKBOX_UNCHECKED_DEFAULT: 'var(--color-border-checkbox-unchecked-default)',
      TOKEN_COLOR_BORDER_CHECKBOX_UNCHECKED_ERROR: 'var(--color-border-checkbox-unchecked-error)',
      TOKEN_COLOR_BORDER_CHECKBOX_UNCHECKED_HOVER: 'var(--color-border-checkbox-unchecked-hover)',
      TOKEN_COLOR_BORDER_CHECKBOX_UNCHECKED_PRESSED: 'var(--color-border-checkbox-unchecked-pressed)',
      TOKEN_COLOR_BORDER_FORMFIELD_ERROR_DEFAULT: 'var(--color-border-formfield-error-default)',
      TOKEN_COLOR_BORDER_FORMFIELD_ERROR_HOVER: 'var(--color-border-formfield-error-hover)',
      TOKEN_COLOR_BORDER_FORMFIELD_DISABLED: 'var(--color-border-formfield-disabled)',
      TOKEN_COLOR_BORDER_INDICATOR: 'var(--color-border-indicator)',
      TOKEN_COLOR_BORDER_POPOVER_PRIMARY: 'var(--color-border-popover-primary)',
      TOKEN_COLOR_BORDER_POPOVER_SECONDARY: 'var(--color-border-popover-secondary)',
      TOKEN_COLOR_BORDER_POPOVER_EDUCATION: 'var(--color-border-popover-education)',
      TOKEN_COLOR_BORDER_PULSAR_DEFAULT: 'var(--color-border-pulsar-default)',
      TOKEN_COLOR_BORDER_PULSAR_HOVER: 'var(--color-border-pulsar-hover)',
      TOKEN_COLOR_BORDER_SWITCH_DEFAULT_SELECTED: 'var(--color-border-switch-default-selected)',
      TOKEN_COLOR_BORDER_SWITCH_DEFAULT_UNSELECTED: 'var(--color-border-switch-default-unselected)',
      TOKEN_COLOR_BORDER_SWITCH_DISABLED_SELECTED: 'var(--color-border-switch-disabled-selected)',
      TOKEN_COLOR_BORDER_SWITCH_DISABLED_UNSELECTED: 'var(--color-border-switch-disabled-unselected)',
      TOKEN_COLOR_BORDER_SWITCH_FOCUS_INNER: 'var(--color-border-switch-focus-inner)',
      TOKEN_COLOR_BORDER_SWITCH_FOCUS_OUTER: 'var(--color-border-switch-focus-outer)',
      TOKEN_COLOR_BORDER_SWITCH_HOVER_UNSELECTED: 'var(--color-border-switch-hover-unselected)',
      TOKEN_COLOR_BORDER_SWITCH_PRESSED_UNSELECTED: 'var(--color-border-switch-pressed-unselected)',
      TOKEN_COLOR_BORDER_TABLE_ROW_SELECTED: 'var(--color-border-table-row-selected)',
      TOKEN_COLOR_BORDER_TAG_DISABLED: 'var(--color-border-tag-disabled)',
      TOKEN_COLOR_DATA_VISUALIZATION_10: 'var(--color-data-visualization-10)',
      TOKEN_COLOR_DATA_VISUALIZATION_11: 'var(--color-data-visualization-11)',
      TOKEN_COLOR_DATA_VISUALIZATION_12: 'var(--color-data-visualization-12)',
      TOKEN_COLOR_DATA_VISUALIZATION_01: 'var(--color-data-visualization-01)',
      TOKEN_COLOR_DATA_VISUALIZATION_02: 'var(--color-data-visualization-02)',
      TOKEN_COLOR_DATA_VISUALIZATION_03: 'var(--color-data-visualization-03)',
      TOKEN_COLOR_DATA_VISUALIZATION_04: 'var(--color-data-visualization-04)',
      TOKEN_COLOR_DATA_VISUALIZATION_05: 'var(--color-data-visualization-05)',
      TOKEN_COLOR_DATA_VISUALIZATION_06: 'var(--color-data-visualization-06)',
      TOKEN_COLOR_DATA_VISUALIZATION_07: 'var(--color-data-visualization-07)',
      TOKEN_COLOR_DATA_VISUALIZATION_08: 'var(--color-data-visualization-08)',
      TOKEN_COLOR_DATA_VISUALIZATION_09: 'var(--color-data-visualization-09)',
      TOKEN_COLOR_DATA_VISUALIZATION_PRIMARY: 'var(--color-data-visualization-primary)',
      TOKEN_COLOR_DATA_VISUALIZATION_SUCCESS_GRAPH: 'var(--color-data-visualization-success-graph)',
      TOKEN_COLOR_DATA_VISUALIZATION_SUCCESS_TEXT: 'var(--color-data-visualization-success-text)',
      TOKEN_COLOR_DATA_VISUALIZATION_ERROR_GRAPH: 'var(--color-data-visualization-error-graph)',
      TOKEN_COLOR_DATA_VISUALIZATION_ERROR_TEXT: 'var(--color-data-visualization-error-text)',
      TOKEN_FONT_SIZE_100: 'var(--font-size-100)',
      TOKEN_FONT_SIZE_200: 'var(--font-size-200)',
      TOKEN_FONT_SIZE_300: 'var(--font-size-300)',
      TOKEN_FONT_SIZE_400: 'var(--font-size-400)',
      TOKEN_FONT_SIZE_500: 'var(--font-size-500)',
      TOKEN_FONT_SIZE_600: 'var(--font-size-600)',
      TOKEN_FONT_SIZE_DATEPICKER_DATE: 'var(--font-size-datepicker-date)',
      TOKEN_FONT_SIZE_DATEPICKER_HEADING: 'var(--font-size-datepicker-heading)',
      TOKEN_FONT_WEIGHT_NORMAL: 'var(--font-weight-normal)',
      TOKEN_FONT_WEIGHT_SEMIBOLD: 'var(--font-weight-semibold)',
      TOKEN_FONT_WEIGHT_BOLD: 'var(--font-weight-bold)',
      TOKEN_FONT_WEIGHT_DATEPICKER_DATE: 'var(--font-weight-datepicker-date)',
      TOKEN_FONT_WEIGHT_DATEPICKER_HEADING: 'var(--font-weight-datepicker-heading)',
      TOKEN_FONT_FAMILY_DEFAULT_LATIN: 'var(--font-family-default-latin)',
      TOKEN_FONT_FAMILY_DEFAULT_JAPANESE: 'var(--font-family-default-japanese)',
      TOKEN_FONT_FAMILY_CODE: 'var(--font-family-code)',
      TOKEN_FONT_FAMILY_DATEPICKER_DATE: 'var(--font-family-datepicker-date)',
      TOKEN_FONT_FAMILY_DATEPICKER_HEADING: 'var(--font-family-datepicker-heading)',
      TOKEN_FONT_LETTERSPACING_DATEPICKER_DATE: 'var(--font-letterspacing-datepicker-date)',
      TOKEN_FONT_LETTERSPACING_DATEPICKER_HEADING: 'var(--font-letterspacing-datepicker-heading)',
      TOKEN_FONT_LINEHEIGHT_DATEPICKER_DATE: 'var(--font-lineheight-datepicker-date)',
      TOKEN_FONT_LINEHEIGHT_DATEPICKER_HEADING: 'var(--font-lineheight-datepicker-heading)',
      TOKEN_FONT_TEXTDECORATION_DATEPICKER_DATE: 'var(--font-textdecoration-datepicker-date)',
      TOKEN_FONT_TEXTDECORATION_DATEPICKER_HEADING: 'var(--font-textdecoration-datepicker-heading)',
      TOKEN_OPACITY_0: 'var(--opacity-0)',
      TOKEN_OPACITY_100: 'var(--opacity-100)',
      TOKEN_OPACITY_200: 'var(--opacity-200)',
      TOKEN_OPACITY_300: 'var(--opacity-300)',
      TOKEN_OPACITY_400: 'var(--opacity-400)',
      TOKEN_OPACITY_500: 'var(--opacity-500)',
      TOKEN_ROUNDING_0: 'var(--rounding-0)',
      TOKEN_ROUNDING_100: 'var(--rounding-100)',
      TOKEN_ROUNDING_200: 'var(--rounding-200)',
      TOKEN_ROUNDING_300: 'var(--rounding-300)',
      TOKEN_ROUNDING_400: 'var(--rounding-400)',
      TOKEN_ROUNDING_500: 'var(--rounding-500)',
      TOKEN_ROUNDING_600: 'var(--rounding-600)',
      TOKEN_ROUNDING_700: 'var(--rounding-700)',
      TOKEN_ROUNDING_800: 'var(--rounding-800)',
      TOKEN_ROUNDING_PILL: 'var(--rounding-pill)',
      TOKEN_ROUNDING_CIRCLE: 'var(--rounding-circle)',
      TOKEN_ROUNDING_DATEPICKER_CONTAINER: 'var(--rounding-datepicker-container)',
      TOKEN_ROUNDING_DATEPICKER_DAYS: 'var(--rounding-datepicker-days)',
      TOKEN_ROUNDING_DATEPICKER_NAVIGATION: 'var(--rounding-datepicker-navigation)',
      TOKEN_ROUNDING_DATEPICKER_RANGE_START: 'var(--rounding-datepicker-range-start)',
      TOKEN_ROUNDING_DATEPICKER_RANGE_MIDDLE: 'var(--rounding-datepicker-range-middle)',
      TOKEN_ROUNDING_DATEPICKER_RANGE_END: 'var(--rounding-datepicker-range-end)',
      TOKEN_SPACE_0: 'var(--space-0)',
      TOKEN_SPACE_100: 'var(--space-100)',
      TOKEN_SPACE_200: 'var(--space-200)',
      TOKEN_SPACE_300: 'var(--space-300)',
      TOKEN_SPACE_400: 'var(--space-400)',
      TOKEN_SPACE_500: 'var(--space-500)',
      TOKEN_SPACE_600: 'var(--space-600)',
      TOKEN_SPACE_700: 'var(--space-700)',
      TOKEN_SPACE_800: 'var(--space-800)',
      TOKEN_SPACE_900: 'var(--space-900)',
      TOKEN_SPACE_1000: 'var(--space-1000)',
      TOKEN_SPACE_1100: 'var(--space-1100)',
      TOKEN_SPACE_1200: 'var(--space-1200)',
      TOKEN_SPACE_1300: 'var(--space-1300)',
      TOKEN_SPACE_1400: 'var(--space-1400)',
      TOKEN_SPACE_1500: 'var(--space-1500)',
      TOKEN_SPACE_1600: 'var(--space-1600)',
      TOKEN_SPACE_NEGATIVE_100: 'var(--space-negative-100)',
      TOKEN_SPACE_NEGATIVE_200: 'var(--space-negative-200)',
      TOKEN_SPACE_NEGATIVE_300: 'var(--space-negative-300)',
      TOKEN_SPACE_NEGATIVE_400: 'var(--space-negative-400)',
      TOKEN_SPACE_NEGATIVE_500: 'var(--space-negative-500)',
      TOKEN_SPACE_NEGATIVE_600: 'var(--space-negative-600)',
      TOKEN_SPACE_NEGATIVE_700: 'var(--space-negative-700)',
      TOKEN_SPACE_NEGATIVE_800: 'var(--space-negative-800)',
      TOKEN_SPACE_NEGATIVE_900: 'var(--space-negative-900)',
      TOKEN_SPACE_NEGATIVE_1000: 'var(--space-negative-1000)',
      TOKEN_SPACE_NEGATIVE_1100: 'var(--space-negative-1100)',
      TOKEN_SPACE_NEGATIVE_1200: 'var(--space-negative-1200)',
      TOKEN_SPACE_NEGATIVE_1300: 'var(--space-negative-1300)',
      TOKEN_SPACE_NEGATIVE_1400: 'var(--space-negative-1400)',
      TOKEN_SPACE_NEGATIVE_1500: 'var(--space-negative-1500)',
      TOKEN_SPACE_NEGATIVE_1600: 'var(--space-negative-1600)',
      TOKEN_ELEVATION_FLOATING: 'var(--elevation-floating)',
      TOKEN_ELEVATION_RAISED_TOP: 'var(--elevation-raised-top)',
      TOKEN_ELEVATION_RAISED_BOTTOM: 'var(--elevation-raised-bottom)',
      TOKEN_ELEVATION_DATEPICKER: 'var(--elevation-datepicker)'
    });

    /**
     * @fileoverview Only valid tokens: prevent the consumption of Gestalt tokens via hard-coded strings p.e. var(--color-border-error). Instead import constant from '@swipebox/morphe-design-tokens' p.e. import { TOKEN_COLOR_BORDER_ERROR } from '@swipebox/morphe-design-tokens'.
     */
    const tokensValues = Object.entries(constants);
    const rule$7 = {
        meta: {
            type: 'suggestion',
            docs: {
                description: 'Only valid tokens: Import Gestalt tokens from gestalt-design-tokens rather than hard-coded strings',
                category: 'Gestalt alternatives',
                recommended: true,
                url: 'https://gestalt.pinterest.systems/eslint%20plugin#gestaltprefer-list',
            },
            schema: [],
            fixable: 'code',
            messages: {
                invalidTokenString: `This string contains Gestalt hard-coded strings tokens: '{{ token }}'. Replace with equivalent constant: import { {{ replacement }} } from '@swipebox/morphe-design-tokens'.`,
            },
        },
        create(context) {
            // @ts-expect-error - TS7034 - Variable 'data' implicitly has type 'any' in some locations where its type cannot be determined.
            let data;
            return {
                // @ts-expect-error - TS7006 - Parameter 'programNode' implicitly has an 'any' type.
                Program(programNode) {
                    // @ts-expect-error - TS7006 - Parameter 'nodeToken' implicitly has an 'any' type.
                    programNode.tokens.forEach((nodeToken) => {
                        if ((nodeToken.type === 'String' || nodeToken.type === 'Template') &&
                            tokensValues.some(([key, value]) => {
                                const match = typeof value === 'string' ? value.match(/var\(([^)]+)\)/) : null;
                                const hasToken = typeof value === 'string' && match && match[1]
                                    ? nodeToken.value.match(match[1])
                                    : false;
                                if (hasToken) {
                                    data = [key, value];
                                }
                                return hasToken;
                            })) {
                            context.report({
                                node: nodeToken,
                                messageId: 'invalidTokenString',
                                data: {
                                    // @ts-expect-error - TS7005 - Variable 'data' implicitly has an 'any' type.
                                    token: data === null || data === void 0 ? void 0 : data[1],
                                    // @ts-expect-error - TS7005 - Variable 'data' implicitly has an 'any' type.
                                    replacement: data === null || data === void 0 ? void 0 : data[0],
                                },
                                // @ts-expect-error - TS7006 - Parameter 'fixer' implicitly has an 'any' type.
                                fix: (fixer) => {
                                    const importFixers = fixer.insertTextBefore(programNode, `import { ${
                                // @ts-expect-error - TS7005 - Variable 'data' implicitly has an 'any' type. | TS7005 - Variable 'data' implicitly has an 'any' type.
                                typeof (data === null || data === void 0 ? void 0 : data[0]) === 'string' ? data === null || data === void 0 ? void 0 : data[0] : ''} } from '@swipebox/morphe-design-tokens';\n`);
                                    const textFixer = fixer.replaceText(nodeToken, getTextNodeFromSourceCode({ context, elementNode: nodeToken }).replace(/^/, 
                                    // @ts-expect-error - TS7005 - Variable 'data' implicitly has an 'any' type. | TS7005 - Variable 'data' implicitly has an 'any' type.
                                    `\`\${${typeof (data === null || data === void 0 ? void 0 : data[0]) === 'string' ? data === null || data === void 0 ? void 0 : data[0] : ''}}\` + `));
                                    const fixers = [importFixers, textFixer];
                                    return fixers;
                                },
                            });
                        }
                    });
                },
            };
        },
    };

    /**
     * @fileoverview Prefer Box: prevent HTML tags supported in Box through the `as` prop
     */
    const SUPPORTED_HTML_TAGS = [
        'article',
        'aside',
        'caption',
        'details',
        'figcaption',
        'figure',
        'footer',
        'header',
        'main',
        'nav',
        'section',
        'summary',
    ];
    const rule$6 = {
        meta: {
            type: 'suggestion',
            docs: {
                description: `Prefer Box: prevent HTML tags supported in Box through the \`as\` prop: ${SUPPORTED_HTML_TAGS.join(', ')}, instead',
      category: 'Gestalt alternatives`,
                recommended: true,
                url: 'https://gestalt.pinterest.systems/eslint%20plugin#gestaltprefer-box-as-tag',
            },
            fixable: 'code',
            schema: [],
            messages: {
                disallowed: `Use <Box as="{{ tagName }}"></Box>.`,
            },
        },
        create(context) {
            // @ts-expect-error - TS7034 - Variable 'programNode' implicitly has type 'any' in some locations where its type cannot be determined.
            let programNode;
            // @ts-expect-error - TS7034 - Variable 'gestaltImportNode' implicitly has type 'any' in some locations where its type cannot be determined.
            let gestaltImportNode;
            let isImportFixerExecuted = false;
            // @ts-expect-error - TS7006 - Parameter 'node' implicitly has an 'any' type.
            const importDeclarationFnc = (node) => {
                if (!node)
                    return;
                const isGestaltImportNode = hasImport({ importNode: node, path: 'gestalt' });
                if (!isGestaltImportNode)
                    return;
                gestaltImportNode = node;
            };
            // @ts-expect-error - TS7006 - Parameter 'node' implicitly has an 'any' type.
            const jSXElementFnc = (node) => {
                const tagName = getHtmlTag({ elementNode: node });
                // @ts-expect-error - TS2345 - Argument of type 'string' is not assignable to parameter of type '"summary" | "article" | "aside" | "caption" | "details" | "figcaption" | "figure" | "footer" | "header" | "main" | "nav" | "section"'.
                if (!SUPPORTED_HTML_TAGS.includes(tagName))
                    return null;
                return context.report({
                    node,
                    messageId: 'disallowed',
                    data: { tagName },
                    // @ts-expect-error - TS7006 - Parameter 'fixer' implicitly has an 'any' type.
                    fix: (fixer) => {
                        const tagFixers = renameTagWithPropsFixer({
                            context,
                            elementNode: node,
                            fixer,
                            // @ts-expect-error - TS7005 - Variable 'gestaltImportNode' implicitly has an 'any' type.
                            gestaltImportNode,
                            newComponentName: 'Box',
                            modifiedPropsString: buildProps({
                                context,
                                elementNode: node,
                                propsToAdd: `as="${tagName}"`,
                            }),
                            tagName,
                        });
                        const importFixers = updateGestaltImportFixer({
                            fixer,
                            // @ts-expect-error - TS7005 - Variable 'gestaltImportNode' implicitly has an 'any' type.
                            gestaltImportNode,
                            newComponentName: 'Box',
                            // @ts-expect-error - TS7005 - Variable 'programNode' implicitly has an 'any' type.
                            programNode,
                        });
                        const fixers = !isImportFixerExecuted ? [...tagFixers, importFixers] : tagFixers;
                        isImportFixerExecuted = true;
                        return fixers;
                    },
                });
            };
            return {
                // @ts-expect-error - TS7006 - Parameter 'node' implicitly has an 'any' type.
                Program: (node) => {
                    programNode = node;
                },
                ImportDeclaration: importDeclarationFnc,
                JSXElement: jSXElementFnc,
            };
        },
    };

    /**
     * @fileoverview Prevent using inline styles on divs that could be gestalt Box props
     *
     * We prefer using gestalt Box over divs with inline styling to get styling consistency
     * across the app and shared css classes. This linter checks for usage of inline styling
     * that is available as Box props.
     */
    // @ts-expect-error - TS7006 - Parameter 'attr' implicitly has an 'any' type.
    function getInlineDefinedStyles(attr) {
        return attr.value.expression.properties ? attr.value.expression.properties : null;
    }
    function getVariableDefinedStyles(ref) {
        return (ref.resolved &&
            ref.resolved.defs &&
            ref.resolved.defs[0] &&
            ref.resolved.defs[0].node &&
            ref.resolved.defs[0].node.init &&
            ref.resolved.defs[0].node.init.properties &&
            ref.resolved.defs[0].node.init.properties);
    }
    const rule$5 = {
        meta: {
            type: 'suggestion',
            docs: {
                description: 'Warns over div inline styling that is already available as Box props',
                category: 'Gestalt alternatives',
                recommended: false,
                url: 'https://gestalt.pinterest.systems/eslint%20plugin#gestaltprefer-box-inline-style',
            },
            schema: [
                {
                    type: 'object',
                    additionalProperties: false,
                },
            ],
            messages: {
                disallowed: `Replace this div with a Gestalt Box.\n{{errorMessages}}`,
            },
        },
        create(context) {
            // @ts-expect-error - TS7006 - Parameter 'matchedErrors' implicitly has an 'any' type. | TS7006 - Parameter 'key' implicitly has an 'any' type.
            function matchKeyErrors(matchedErrors, key) {
                let alternateProp = '';
                switch (key.name) {
                    case 'backgroundColor':
                        // @ts-expect-error - TS2322 - Type 'string | null | undefined' is not assignable to type 'string'.
                        alternateProp = validateBackgroundColor(key.value);
                        if (alternateProp) {
                            matchedErrors.push(generateDefaultMessage(alternateProp));
                        }
                        break;
                    case 'borderRadius':
                        // @ts-expect-error - TS2322 - Type 'string | number | null | undefined' is not assignable to type 'string'.
                        alternateProp = validateBorderRadius(key.value);
                        if (alternateProp) {
                            matchedErrors.push(generateDefaultMessage(alternateProp));
                        }
                        break;
                    case 'border':
                        // @ts-expect-error - TS2322 - Type 'string | null | undefined' is not assignable to type 'string'.
                        alternateProp = validateBorder(key.value);
                        if (alternateProp) {
                            matchedErrors.push(generateDefaultMessage(alternateProp));
                        }
                        break;
                }
                // @ts-expect-error - TS7006 - Parameter 'x' implicitly has an 'any' type.
                return matchedErrors.filter((x) => x);
            }
            return {
                // @ts-expect-error - TS7006 - Parameter 'node' implicitly has an 'any' type.
                JSXOpeningElement(node) {
                    if (node.name.name !== 'div') {
                        return;
                    }
                    Object.keys(node.attributes).some((attrKey) => {
                        const attr = node.attributes[attrKey];
                        const matched = attr.name && attr.name.name === 'style';
                        if (matched) {
                            // If we have style properties here, this is an object declared inline
                            let styleProperties;
                            styleProperties = getInlineDefinedStyles(attr);
                            // Not declared inline? Check to see if there's a variable matching the name defined
                            if (!styleProperties && attr.value.expression.name) {
                                const scope = context.getScope(node);
                                // Look in local scope for variable reference
                                const ref = scope.references.find(
                                // @ts-expect-error - TS7006 - Parameter 'reference' implicitly has an 'any' type.
                                (reference) => reference.identifier.name === attr.value.expression.name);
                                if (ref) {
                                    styleProperties = getVariableDefinedStyles(ref);
                                }
                            }
                            if (styleProperties) {
                                const errorMessages = styleProperties
                                    .map(({ key, type, value }) => {
                                    // Handle things like spread props
                                    if (!key || value.value === undefined) {
                                        return { name: type, value: '' };
                                    }
                                    return { name: key.name, value: value.value };
                                })
                                    .reduce(matchKeyErrors, []);
                                if (errorMessages.length) {
                                    context.report({
                                        node: attr,
                                        messageId: 'disallowed',
                                        data: { errorMessages: errorMessages.join('\n') },
                                    });
                                }
                            }
                        }
                        return matched;
                    });
                },
            };
        },
    };

    /**
     * @fileoverview Prefer Box: prevent <div> tags that don't contain disallowed attributes: className, onClick, or disallowed props on `Box` (no-box-disallowed-props ESLint rule)
     */
    const rule$4 = {
        meta: {
            type: 'suggestion',
            docs: {
                description: "Prefer Box: prevent <div> tags that don't contain disallowed attributes: className, onClick. Use Gestalt Box, instead",
                category: 'Gestalt alternatives',
                recommended: true,
                url: 'https://gestalt.pinterest.systems/eslint%20plugin#gestaltprefer-box-no-disallowed',
            },
            fixable: 'code',
            schema: [],
            messages: {
                disallowedLonelyRef: `Use <Box ref={ref}></Box> or other Gestalt components that support ref.`,
                disallowed: `Use <Box></Box>.`,
            },
        },
        create(context) {
            // @ts-expect-error - TS7034 - Variable 'programNode' implicitly has type 'any' in some locations where its type cannot be determined.
            let programNode;
            // @ts-expect-error - TS7034 - Variable 'gestaltImportNode' implicitly has type 'any' in some locations where its type cannot be determined.
            let gestaltImportNode;
            let importFixerRun = false;
            // @ts-expect-error - TS7006 - Parameter 'node' implicitly has an 'any' type.
            const importDeclarationFnc = (node) => {
                if (!node)
                    return;
                const isGestaltImportNode = hasImport({ importNode: node, path: 'gestalt' });
                if (!isGestaltImportNode)
                    return;
                gestaltImportNode = node;
            };
            // @ts-expect-error - TS7006 - Parameter 'node' implicitly has an 'any' type.
            const jSXElementFnc = (node) => {
                const boxDisallowedAttributes = ['className', 'onClick'];
                const ignoreEslintPluginJsxA11yConflictingAttributes = [
                    'role',
                    'onMouseOver',
                    'onMouseOut',
                    'accessKey',
                    'autoFocus',
                    'tabIndex',
                ];
                const ignoreAttributes = [
                    ...boxDisallowedAttributes,
                    ...ignoreEslintPluginJsxA11yConflictingAttributes,
                ];
                // First, exit if div should stay unmodified
                if (!isTag({ elementNode: node.openingElement, tagName: 'div' }) ||
                    hasSpreadAttributes({ elementNode: node.openingElement }) ||
                    hasAttributes({
                        elementNode: node.openingElement,
                        tagName: 'div',
                        attributes: ignoreAttributes,
                    }) ||
                    hasUnsupportedAttributes({
                        elementNode: node.openingElement,
                        tagName: 'div',
                        // "style" is included as supportedAttributes because it'll be replaced with dangerouslySetInlineStyle
                        supportedAttributes: [...allowedBaseProps, 'style'],
                    }) ||
                    hasAriaAttributes({
                        elementNode: node.openingElement,
                        tagName: 'div',
                    })) {
                    return null;
                }
                // Second, handle no lonely ref cases
                if (hasLonelyAttribute({ elementNode: node.openingElement, tagName: 'div', attribute: 'ref' })) {
                    return context.report({
                        node,
                        messageId: 'disallowedLonelyRef',
                        // @ts-expect-error - TS7006 - Parameter 'fixer' implicitly has an 'any' type.
                        fix: (fixer) => {
                            const tagFixers = renameTagFixer({
                                context,
                                elementNode: node,
                                fixer,
                                // @ts-expect-error - TS7005 - Variable 'gestaltImportNode' implicitly has an 'any' type.
                                gestaltImportNode,
                                newComponentName: 'Box',
                                tagName: 'div',
                            });
                            const importFixers = updateGestaltImportFixer({
                                // @ts-expect-error - TS7005 - Variable 'gestaltImportNode' implicitly has an 'any' type.
                                gestaltImportNode,
                                fixer,
                                newComponentName: 'Box',
                                // @ts-expect-error - TS7005 - Variable 'programNode' implicitly has an 'any' type.
                                programNode,
                            });
                            const fixers = !importFixerRun ? [...tagFixers, importFixers] : tagFixers;
                            importFixerRun = true;
                            return fixers;
                        },
                    });
                }
                // Last, handle allowed div modifications
                const styleNode = getNodeFromPropName({ elementNode: node, propName: 'style' });
                const propsToAdd = styleNode
                    ? getTextNodeFromSourceCode({ context, elementNode: styleNode }).replace(
                    // eslint-disable-next-line prefer-regex-literals
                    new RegExp(/style={([\w \W \d \s]+)}/, 'i'), // regex expression to match style={{ [key]: values }}
                    (match, p1) => `dangerouslySetInlineStyle={{ __style: ${p1} }}`)
                    : undefined;
                // For any other div tag where there's neither className nor lonely ref attributes
                return context.report({
                    node,
                    messageId: 'disallowed',
                    // @ts-expect-error - TS7006 - Parameter 'fixer' implicitly has an 'any' type.
                    fix: (fixer) => {
                        const tagFixers = renameTagWithPropsFixer({
                            context,
                            elementNode: node,
                            fixer,
                            // @ts-expect-error - TS7005 - Variable 'gestaltImportNode' implicitly has an 'any' type.
                            gestaltImportNode,
                            newComponentName: 'Box',
                            modifiedPropsString: buildProps({
                                context,
                                elementNode: node,
                                propSorting: false,
                                propsToAdd,
                                propsToRemove: ['style'],
                            }),
                            tagName: 'div',
                        });
                        const importFixers = updateGestaltImportFixer({
                            // @ts-expect-error - TS7005 - Variable 'gestaltImportNode' implicitly has an 'any' type.
                            gestaltImportNode,
                            fixer,
                            newComponentName: 'Box',
                            // @ts-expect-error - TS7005 - Variable 'programNode' implicitly has an 'any' type.
                            programNode,
                        });
                        const fixers = !importFixerRun ? [...tagFixers, importFixers] : tagFixers;
                        importFixerRun = true;
                        return fixers;
                    },
                });
            };
            return {
                // @ts-expect-error - TS7006 - Parameter 'node' implicitly has an 'any' type.
                Program: (node) => {
                    programNode = node;
                },
                ImportDeclaration: importDeclarationFnc,
                JSXElement: jSXElementFnc,
            };
        },
    };

    /**
     * @fileoverview Encourage the use of Flex instead of Box
     *
     * We prefer using Flex over Box to better separate concerns and to encourage
     * the usage of `gap`. This linter checks for usage of Box that could be Flex
     * given the used props.
     */
    const sharedProps = [
        'alignContent',
        'alignItems',
        'alignSelf',
        'children',
        'direction',
        'flex',
        'height',
        'justifyContent',
        'maxHeight',
        'maxWidth',
        'minHeight',
        'minWidth',
        'overflow',
        'width',
        'wrap',
    ];
    const errorMessage = "Please use Flex for flexbox layouts. If you are wrapping children in Boxes to set margin/padding, try using Flex's `gap` prop instead!";
    const rule$3 = {
        meta: {
            docs: {
                description: 'Encourage usage of Flex instead of Box',
                category: 'Gestalt alternatives',
                recommended: true,
                url: 'https://gestalt.pinterest.systems/eslint%20plugin#gestaltprefer-flex',
            },
            fixable: 'code',
            messages: {
                disallowed: errorMessage,
            },
            schema: [
                {
                    type: 'object',
                    additionalProperties: false,
                },
            ],
            type: 'suggestion',
        },
        create(context) {
            let hasImportedBox = false;
            let hasImportedFlex = false;
            // @ts-expect-error - TS7034 - Variable 'gestaltImportStatement' implicitly has type 'any' in some locations where its type cannot be determined.
            let gestaltImportStatement;
            // @ts-expect-error - TS7034 - Variable 'programNode' implicitly has type 'any' in some locations where its type cannot be determined.
            let programNode;
            let isImportFixerExecuted = false;
            let hasAlignItems = false;
            let hasJustifyContent = false;
            // @ts-expect-error - TS7034 - Variable 'boxImportName' implicitly has type 'any' in some locations where its type cannot be determined.
            let boxImportName;
            // @ts-expect-error - TS7006 - Parameter 'decl' implicitly has an 'any' type.
            const importDeclaration = (decl) => {
                // Not a Gestalt import
                if (decl.source.value !== 'gestalt') {
                    return;
                }
                // @ts-expect-error - TS7006 - Parameter 'node' implicitly has an 'any' type.
                hasImportedBox = decl.specifiers.some((node) => node.imported.name === 'Box');
                // @ts-expect-error - TS7006 - Parameter 'node' implicitly has an 'any' type.
                hasImportedFlex = decl.specifiers.some((node) => node.imported.name === 'Flex');
                if (hasImportedBox) {
                    // @ts-expect-error - TS7006 - Parameter 'node' implicitly has an 'any' type.
                    const boxImportDeclaration = decl.specifiers.find((node) => node.imported.name === 'Box');
                    // Hang on to the local name, we'll need this later
                    boxImportName = boxImportDeclaration.local.name;
                    gestaltImportStatement = decl;
                }
            };
            // @ts-expect-error - TS7006 - Parameter 'node' implicitly has an 'any' type.
            const jsxOpeningElement = (node) => {
                // We have no Boxes, or this is not a Box
                // @ts-expect-error - TS7005 - Variable 'boxImportName' implicitly has an 'any' type.
                if (!hasImportedBox || node.name.name !== boxImportName) {
                    return;
                }
                // @ts-expect-error - TS7031 - Binding element 'name' implicitly has an 'any' type. | TS7031 - Binding element 'value' implicitly has an 'any' type.
                const props = node.attributes.map(({ name, value }) => ({
                    key: name === null || name === void 0 ? void 0 : name.name,
                    value: value === null || value === void 0 ? void 0 : value.value,
                }));
                // @ts-expect-error - TS7031 - Binding element 'key' implicitly has an 'any' type.
                const displayProp = props.find(({ key }) => key === 'display');
                // No `display` prop or not `display="flex"`
                if (!displayProp || displayProp.value !== 'flex') {
                    return;
                }
                const notFlexProps = props
                    // @ts-expect-error - TS7031 - Binding element 'key' implicitly has an 'any' type.
                    .filter(({ key }) => key !== 'display')
                    // @ts-expect-error - TS7031 - Binding element 'key' implicitly has an 'any' type.
                    .filter(({ key }) => !sharedProps.includes(key));
                // Props are set that Flex doesn't support, needs to remain a Box
                if (notFlexProps.length > 0) {
                    return;
                }
                // @ts-expect-error - TS7031 - Binding element 'key' implicitly has an 'any' type.
                if (props.map(({ key }) => key).includes('alignItems')) {
                    hasAlignItems = true;
                }
                // @ts-expect-error - TS7031 - Binding element 'key' implicitly has an 'any' type.
                if (props.map(({ key }) => key).includes('justifyContent')) {
                    hasJustifyContent = true;
                }
                context.report({
                    node,
                    messageId: 'disallowed',
                    // @ts-expect-error - TS7006 - Parameter 'fixer' implicitly has an 'any' type.
                    fix: (fixer) => {
                        // Are there other Box nodes aside from the one we're currently on?
                        // We can only get a count of tags without opening/closing info, and they're not paired.
                        // This count is _before_ this fix runs, but _after_ previous fixes in the file have run (if applicable).
                        // So first we'll determine how many tags are accounted for by the current node.
                        const currentNodeTagCount = node.selfClosing ? 1 : 2;
                        // Next we'll get a count of all the Box tags in the file
                        // @ts-expect-error - TS7005 - Variable 'programNode' implicitly has an 'any' type.
                        const boxTagsCount = programNode.tokens
                            // @ts-expect-error - TS7031 - Binding element 'type' implicitly has an 'any' type.
                            .filter(({ type }) => type === 'JSXIdentifier')
                            // @ts-expect-error - TS7031 - Binding element 'value' implicitly has an 'any' type. | TS7005 - Variable 'boxImportName' implicitly has an 'any' type.
                            .filter(({ value }) => value === boxImportName).length;
                        // Once we remove the current node's tags from the overall Box count, are there Boxes left?
                        // If so, we need to keep the Box import. Otherwise we can remove it.
                        // @ts-expect-error - TS7005 - Variable 'boxImportName' implicitly has an 'any' type.
                        const importsToRemove = boxTagsCount - currentNodeTagCount > 0 ? [] : [boxImportName];
                        let renamedFlexImport;
                        // If the file doesn't already import Flex and the Box import was renamed,
                        // let's make a best-guess attempt at honoring that renaming
                        // @ts-expect-error - TS7005 - Variable 'boxImportName' implicitly has an 'any' type. | TS7005 - Variable 'boxImportName' implicitly has an 'any' type.
                        if (!hasImportedFlex && boxImportName !== 'Box' && boxImportName.includes('Box')) {
                            // @ts-expect-error - TS7005 - Variable 'boxImportName' implicitly has an 'any' type.
                            renamedFlexImport = boxImportName.replace('Box', 'Flex');
                        }
                        // Update the import statement: add Flex if needed, remove Box if no longer needed
                        const importFixers = updateGestaltImportFixer({
                            fixer,
                            // @ts-expect-error - TS7005 - Variable 'gestaltImportStatement' implicitly has an 'any' type.
                            gestaltImportNode: gestaltImportStatement,
                            importsToRemove,
                            newComponentName: renamedFlexImport ? `Flex as ${renamedFlexImport}` : 'Flex',
                            // @ts-expect-error - TS7005 - Variable 'programNode' implicitly has an 'any' type.
                            programNode,
                        });
                        const additionalProps = [];
                        // Make Box's defaults explicit since they differ from Flex's defaults
                        if (!hasAlignItems) {
                            additionalProps.push('alignItems="stretch"');
                        }
                        if (!hasJustifyContent) {
                            additionalProps.push('justifyContent="start"');
                        }
                        // Replace the Box node with Flex, adding additional props if necessary
                        const tagFixers = renameTagWithPropsFixer({
                            context,
                            elementNode: node,
                            fixer,
                            // @ts-expect-error - TS7005 - Variable 'gestaltImportStatement' implicitly has an 'any' type.
                            gestaltImportNode: gestaltImportStatement,
                            modifiedPropsString: buildProps({
                                context,
                                elementNode: node,
                                propsToAdd: additionalProps.join(' '),
                                propsToRemove: ['display'],
                            }),
                            newComponentName: renamedFlexImport !== null && renamedFlexImport !== void 0 ? renamedFlexImport : 'Flex',
                            tagName: 'Box',
                        });
                        const fixers = !isImportFixerExecuted ? [...tagFixers, importFixers] : tagFixers;
                        isImportFixerExecuted = true;
                        return fixers;
                    },
                });
            };
            return {
                // @ts-expect-error - TS7006 - Parameter 'node' implicitly has an 'any' type.
                Program: (node) => {
                    programNode = node;
                },
                ImportDeclaration: importDeclaration,
                JSXOpeningElement: jsxOpeningElement,
            };
        },
    };

    /**
     * @fileoverview Prefer Heading: Prevent heading tags (h1 ... h6), use Gestalt Heading, instead
     */
    const MESSAGES$1 = {
        fixMessageHeading: `Use Heading from Gestalt with accessibilityLevel (default autofix):\n
  <Heading accessibilityLevel={| 1 | 2 | 3 | 4 | 5 | 6 |}>Text</Heading>\n
  OR Use a presentational Heading from Gestalt:\n
  <Heading accessibilityLevel="none">Text</Heading>\n
  'none' hides Heading from assistive technology: see suggested options below to autofix`,
        suggestionMessageA11yLevelNone: `Use a presentational Heading from Gestalt instead (accessibilityLevel="none")`,
    };
    const rule$2 = {
        meta: {
            type: 'suggestion',
            docs: {
                description: 'Prefer Heading: Prevent heading tags (h1 ... h6), use Gestalt Heading, instead',
                category: 'Gestalt alternatives',
                recommended: true,
                url: 'https://gestalt.pinterest.systems/eslint%20plugin#gestaltprefer-link',
            },
            fixable: 'code',
            schema: [],
            messages: {
                fixMessageHeading: MESSAGES$1.fixMessageHeading,
                suggestionMessageA11yLevelNone: MESSAGES$1.suggestionMessageA11yLevelNone,
            },
            hasSuggestions: true,
        },
        create(context) {
            // @ts-expect-error - TS7034 - Variable 'programNode' implicitly has type 'any' in some locations where its type cannot be determined.
            let programNode;
            // @ts-expect-error - TS7034 - Variable 'gestaltImportNode' implicitly has type 'any' in some locations where its type cannot be determined.
            let gestaltImportNode;
            let importFixerRun = false;
            const headingTags = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'];
            // @ts-expect-error - TS7006 - Parameter 'node' implicitly has an 'any' type.
            const importDeclarationFnc = (node) => {
                if (!node)
                    return;
                const isGestaltImportNode = hasImport({ importNode: node, path: 'gestalt' });
                if (!isGestaltImportNode)
                    return;
                gestaltImportNode = node;
            };
            // @ts-expect-error - TS7006 - Parameter 'node' implicitly has an 'any' type.
            const jSXElementFnc = (node) => {
                const headingDisallowedAttributes = ['className'];
                // First, exit if anchor tag should stay unmodified
                if (!isTag({ elementNode: node.openingElement, tagName: headingTags }) ||
                    hasSpreadAttributes({ elementNode: node.openingElement }) ||
                    hasAttributes({
                        elementNode: node.openingElement,
                        tagName: headingTags,
                        attributes: headingDisallowedAttributes,
                    }) ||
                    hasUnsupportedAttributes({
                        elementNode: node.openingElement,
                        tagName: headingTags,
                        supportedAttributes: [],
                    })) {
                    return null;
                }
                const headingTag = getHtmlTag({ elementNode: node });
                const a11yLevel = headingTag.replace('h', '');
                const a11yLevelProp = `accessibilityLevel={${a11yLevel}}`;
                const a11yLevelNoneProp = `accessibilityLevel="none"`;
                // For any other anchor tag modification
                return context.report({
                    node,
                    messageId: 'fixMessageHeading',
                    // @ts-expect-error - TS7006 - Parameter 'fixer' implicitly has an 'any' type.
                    fix: (fixer) => {
                        const tagFixers = a11yLevel === '1'
                            ? renameTagFixer({
                                context,
                                elementNode: node,
                                fixer,
                                // @ts-expect-error - TS7005 - Variable 'gestaltImportNode' implicitly has an 'any' type.
                                gestaltImportNode,
                                newComponentName: 'Heading',
                                tagName: headingTag,
                            })
                            : renameTagWithPropsFixer({
                                context,
                                elementNode: node,
                                fixer,
                                // @ts-expect-error - TS7005 - Variable 'gestaltImportNode' implicitly has an 'any' type.
                                gestaltImportNode,
                                newComponentName: 'Heading',
                                modifiedPropsString: a11yLevelProp,
                                tagName: headingTag,
                            });
                        const importFixers = updateGestaltImportFixer({
                            // @ts-expect-error - TS7005 - Variable 'gestaltImportNode' implicitly has an 'any' type.
                            gestaltImportNode,
                            fixer,
                            newComponentName: 'Heading',
                            // @ts-expect-error - TS7005 - Variable 'programNode' implicitly has an 'any' type.
                            programNode,
                        });
                        const fixers = !importFixerRun ? [...tagFixers, importFixers] : tagFixers;
                        importFixerRun = true;
                        return fixers;
                    },
                    suggest: [
                        {
                            messageId: 'suggestionMessageA11yLevelNone',
                            // @ts-expect-error - TS7006 - Parameter 'fixer' implicitly has an 'any' type.
                            fix: (fixer) => {
                                const tagFixers = renameTagWithPropsFixer({
                                    context,
                                    elementNode: node,
                                    fixer,
                                    // @ts-expect-error - TS7005 - Variable 'gestaltImportNode' implicitly has an 'any' type.
                                    gestaltImportNode,
                                    newComponentName: 'Heading',
                                    modifiedPropsString: a11yLevelNoneProp,
                                    tagName: headingTag,
                                });
                                const importFixers = updateGestaltImportFixer({
                                    // @ts-expect-error - TS7005 - Variable 'gestaltImportNode' implicitly has an 'any' type.
                                    gestaltImportNode,
                                    fixer,
                                    newComponentName: 'Heading',
                                    // @ts-expect-error - TS7005 - Variable 'programNode' implicitly has an 'any' type.
                                    programNode,
                                });
                                const fixers = [...tagFixers, importFixers];
                                return fixers;
                            },
                        },
                    ],
                });
            };
            return {
                // @ts-expect-error - TS7006 - Parameter 'node' implicitly has an 'any' type.
                Program: (node) => {
                    programNode = node;
                },
                ImportDeclaration: importDeclarationFnc,
                JSXElement: jSXElementFnc,
            };
        },
    };

    const buildPreferLinkReducer = ({ context }) => {
        // This function is returned at the end with context in scope
        const preferLinkReducer = (accumulatorAlternatives, { name, node, value }) => {
            const accumulatorAlternativesBuilder = [...accumulatorAlternatives];
            // This function manages all suggested alternatives, if existing
            const handleAlternative = ({ alternative }) => {
                if (alternative) {
                    accumulatorAlternativesBuilder.push({
                        node,
                        prop: alternative,
                    });
                }
            };
            const regex = /nofollow/g;
            const nodeText = getTextNodeFromSourceCode({ context, elementNode: node });
            switch (name) {
                case 'aria-label':
                case 'aria-selected':
                    handleAlternative({
                        alternative: nodeText.replace(name, name === 'aria-label' ? 'accessibilityLabel' : 'accessibilitySelected'),
                    });
                    break;
                case 'target':
                    if (value === '_blank') {
                        handleAlternative({
                            alternative: 'target="blank"',
                        });
                    }
                    break;
                case 'rel':
                    if (regex.test(value)) {
                        handleAlternative({
                            alternative: 'rel="nofollow"',
                        });
                    }
                    break;
                case 'onBlur':
                case 'onClick':
                case 'onFocus':
                case 'onKeyPress':
                    // regex expression to match "={(event)"
                    if (/=\{\(event\) =>/.test(nodeText)) {
                        handleAlternative({
                            alternative: nodeText.replace('(event)', '({ event })'),
                        });
                        // regex expression to match "={()"
                    }
                    else if (/={\(\)/.test(nodeText)) {
                        handleAlternative({
                            alternative: nodeText, // keep as it is
                        });
                    }
                    else {
                        handleAlternative({
                            alternative: nodeText.replace(
                            // eslint-disable-next-line prefer-regex-literals
                            new RegExp(/={(.+)}/, 'i'), // regex expression to match "={console.log}"
                            (match, p1) => `={({ event }) => ${p1}(event)}`),
                        });
                    }
                    break;
            }
            return accumulatorAlternativesBuilder.filter(Boolean);
        };
        return preferLinkReducer;
    };

    /**
     * @fileoverview Prefer Link: Prevent anchor tags that only contain attributes matching supported props in Gestalt Link
     */
    const MESSAGES = {
        fixMessageLink: `Use Link from Gestalt (default autofix): <Link href="">Text</Link>\n
  OR use TapArea, see suggested options below to autofix\n
  OR use Button, <Button role='link' href="" target="" rel="" text=""/>\n
  OR use IconButton, <IconButton role='link' href="" target="" rel="" icon=""/>`,
        suggestionMessageTapArea: `Use TapArea to provide a Node with navigation behavior: <TapArea role="link" href="" onTap={}>{ Node }</TapArea>.`,
    };
    const rule$1 = {
        meta: {
            type: 'suggestion',
            docs: {
                description: 'Prefer Link: Prevent anchor tags that only contain attributes matching supported props in Gestalt Link. Use Gestalt Link, instead',
                category: 'Gestalt alternatives',
                recommended: true,
                url: 'https://gestalt.pinterest.systems/eslint%20plugin#gestaltprefer-link',
            },
            fixable: 'code',
            schema: [],
            messages: {
                fixMessageLink: MESSAGES.fixMessageLink,
                suggestionMessageTapArea: MESSAGES.suggestionMessageTapArea,
            },
            hasSuggestions: true,
        },
        create(context) {
            // @ts-expect-error - TS7034 - Variable 'programNode' implicitly has type 'any' in some locations where its type cannot be determined.
            let programNode;
            // @ts-expect-error - TS7034 - Variable 'gestaltImportNode' implicitly has type 'any' in some locations where its type cannot be determined.
            let gestaltImportNode;
            let importFixerRun = false;
            // @ts-expect-error - TS7006 - Parameter 'node' implicitly has an 'any' type.
            const importDeclarationFnc = (node) => {
                if (!node)
                    return;
                const isGestaltImportNode = hasImport({
                    importNode: node,
                    path: 'gestalt',
                });
                if (!isGestaltImportNode)
                    return;
                gestaltImportNode = node;
            };
            // @ts-expect-error - TS7006 - Parameter 'node' implicitly has an 'any' type.
            const jSXElementFnc = (node) => {
                const boxDisallowedAttributes = ['className', 'style'];
                const supportedAriaAttributes = ['aria-label', 'aria-selected'];
                const supportedEventAttributes = ['onBlur', 'onClick', 'onFocus', 'onKeyPress'];
                const supportedLinkAttributes = [
                    ...supportedAriaAttributes,
                    ...supportedEventAttributes,
                    'href',
                    'id',
                    'ref',
                    'rel',
                    'target',
                ];
                // First, exit if anchor tag should stay unmodified
                if (!isTag({ elementNode: node.openingElement, tagName: 'a' }) ||
                    hasSpreadAttributes({ elementNode: node.openingElement }) ||
                    hasAttributes({
                        elementNode: node.openingElement,
                        tagName: 'a',
                        attributes: boxDisallowedAttributes,
                    }) ||
                    hasUnsupportedAttributes({
                        elementNode: node.openingElement,
                        tagName: 'a',
                        supportedAttributes: supportedLinkAttributes,
                    }) ||
                    hasAriaAttributes({
                        elementNode: node.openingElement,
                        ignoreAttributes: supportedAriaAttributes,
                        tagName: 'a',
                    }) ||
                    hasDataAttributes({
                        elementNode: node.openingElement,
                        tagName: 'a',
                    })) {
                    return null;
                }
                const validatorResponse = buildValidatorResponsesFromProperties({
                    context,
                    keyValueTypeArray: buildKeyValueTypeArray({
                        elementNode: node.openingElement,
                        nodeType: 'openingElementNode',
                    }),
                    reducerCallbackFn: buildPreferLinkReducer,
                });
                const newPropsToAddToLink = ({ alternativeComponent }) => {
                    const newResponse = alternativeComponent === 'Link'
                        ? [...validatorResponse]
                        : [...validatorResponse, { prop: 'role="link"' }];
                    switch (alternativeComponent) {
                        case 'Link':
                            return newResponse === null || newResponse === void 0 ? void 0 : newResponse.map((alternative) => alternative.prop).sort().join(' ');
                        case 'TapArea':
                            return newResponse === null || newResponse === void 0 ? void 0 : newResponse.map((alternative) => {
                                if (typeof alternative.prop === 'string' &&
                                    alternative.prop.startsWith('accessibilitySelected')) {
                                    return false;
                                }
                                if (typeof alternative.prop === 'string' &&
                                    alternative.prop.startsWith('onKeyPress')) {
                                    return false;
                                }
                                return alternative.prop;
                            }).filter(Boolean).sort().join(' ').replace('onClick', 'onTap');
                        default:
                            return '';
                    }
                };
                // For any other anchor tag modification
                return context.report({
                    node,
                    messageId: 'fixMessageLink',
                    // @ts-expect-error - TS7006 - Parameter 'fixer' implicitly has an 'any' type.
                    fix: (fixer) => {
                        const tagFixers = renameTagWithPropsFixer({
                            context,
                            elementNode: node,
                            fixer,
                            // @ts-expect-error - TS7005 - Variable 'gestaltImportNode' implicitly has an 'any' type.
                            gestaltImportNode,
                            newComponentName: 'Link',
                            modifiedPropsString: buildProps({
                                context,
                                elementNode: node,
                                propSorting: false,
                                propsToAdd: newPropsToAddToLink({ alternativeComponent: 'Link' }),
                                propsToRemove: [
                                    ...supportedAriaAttributes,
                                    ...supportedEventAttributes,
                                    'rel',
                                    'target',
                                ],
                            }),
                            tagName: 'a',
                        });
                        const importFixers = updateGestaltImportFixer({
                            // @ts-expect-error - TS7005 - Variable 'gestaltImportNode' implicitly has an 'any' type.
                            gestaltImportNode,
                            fixer,
                            newComponentName: 'Link',
                            // @ts-expect-error - TS7005 - Variable 'programNode' implicitly has an 'any' type.
                            programNode,
                        });
                        const fixers = !importFixerRun ? [...tagFixers, importFixers] : tagFixers;
                        importFixerRun = true;
                        return fixers;
                    },
                    suggest: [
                        {
                            messageId: 'suggestionMessageTapArea',
                            // @ts-expect-error - TS7006 - Parameter 'fixer' implicitly has an 'any' type.
                            fix: (fixer) => {
                                const tagFixers = renameTagWithPropsFixer({
                                    context,
                                    elementNode: node,
                                    fixer,
                                    // @ts-expect-error - TS7005 - Variable 'gestaltImportNode' implicitly has an 'any' type.
                                    gestaltImportNode,
                                    newComponentName: 'TapArea',
                                    modifiedPropsString: buildProps({
                                        context,
                                        elementNode: node,
                                        propSorting: false,
                                        propsToAdd: newPropsToAddToLink({
                                            alternativeComponent: 'TapArea',
                                        }),
                                        propsToRemove: [
                                            ...supportedAriaAttributes,
                                            ...supportedEventAttributes,
                                            'rel',
                                            'target',
                                        ],
                                    }),
                                    tagName: 'a',
                                });
                                const importFixers = updateGestaltImportFixer({
                                    // @ts-expect-error - TS7005 - Variable 'gestaltImportNode' implicitly has an 'any' type.
                                    gestaltImportNode,
                                    fixer,
                                    newComponentName: 'TapArea',
                                    // @ts-expect-error - TS7005 - Variable 'programNode' implicitly has an 'any' type.
                                    programNode,
                                });
                                const fixers = [...tagFixers, importFixers];
                                return fixers;
                            },
                        },
                    ],
                });
            };
            return {
                // @ts-expect-error - TS7006 - Parameter 'node' implicitly has an 'any' type.
                Program: (node) => {
                    programNode = node;
                },
                ImportDeclaration: importDeclarationFnc,
                JSXElement: jSXElementFnc,
            };
        },
    };

    /**
     * @fileoverview Prefer List: Prevent ul or ol list tags for basic use cases.
     */
    const rule = {
        meta: {
            type: 'suggestion',
            docs: {
                description: 'Prefer List: Prevent ul or ol list tags for basic use cases. Use Gestalt List, instead',
                category: 'Gestalt alternatives',
                recommended: true,
                url: 'https://gestalt.pinterest.systems/eslint%20plugin#gestaltprefer-list',
            },
            schema: [],
            messages: {
                messageList: `Use List from Gestalt, <List><List.Item text=""/></List>\n`,
            },
        },
        create(context) {
            return {
                // @ts-expect-error - TS7006 - Parameter 'node' implicitly has an 'any' type.
                JSXOpeningElement(node) {
                    if (node.name.name === 'ul' || node.name.name === 'ol') {
                        context.report({
                            node,
                            messageId: 'messageList',
                        });
                    }
                },
            };
        },
    };

    /* eslint-disable import/no-import-module-exports */
    module.exports = {
        rules: {
            'button-icon-restrictions': rule$g,
            'no-box-disallowed-props': rule$e,
            'no-box-useless-props': rule$c,
            'no-box-marginleft-marginright': rule$d,
            'no-box-dangerous-style-duplicates': rule$f,
            'no-medium-formfields': rule$b,
            'no-role-link-components': rule$a,
            'no-spread-props': rule$9,
            'no-workflow-status-icon': rule$8,
            'only-valid-tokens': rule$7,
            'prefer-box-inline-style': rule$5,
            'prefer-box-no-disallowed': rule$4,
            'prefer-box-as-tag': rule$6,
            'prefer-flex': rule$3,
            'prefer-heading': rule$2,
            'prefer-link': rule$1,
            'prefer-list': rule,
        },
    };
    /* eslint-enable import/no-import-module-exports */

}));

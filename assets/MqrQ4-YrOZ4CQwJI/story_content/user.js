function ExecuteScript(strId)
{
  switch (strId)
  {
      case "6AnRTsxKcKx":
        Script1();
        break;
  }
}

window.InitExecuteScripts = function()
{
var player = GetPlayer();
var object = player.object;
var addToTimeline = player.addToTimeline;
var setVar = player.SetVar;
var getVar = player.GetVar;
window.Script1 = function()
{
  const target = object('6YChuj3Rffv');
const duration = 750;
const easing = 'ease-out';
const id = '69sCA2e642Z';
const growAmount = 0.2;
player.addForTriggers(
id,
target.animate([
{ scale: `${1 + growAmount}` }
],
  { fill: 'forwards', duration, easing }
)
);
}

};
